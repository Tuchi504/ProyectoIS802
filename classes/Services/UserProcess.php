<?php
include_once __DIR__."/../Repository/UserRDAO.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Config/Configurations.php";

/**
 * Clase encargada de la lógica de negocio y procesamiento de datos de usuarios.
 * Actúa como intermediario entre los controladores y el acceso a datos (DAO).
 * @version 1.1
 * @since 2026/02/25
 * @date 2026/03/14
 */
class UserProcess {

    private $userDao;

    public function __construct() {
        $this->userDao = new UserRDAO();
    }

    /**
     * Obtiene los puestos en la comisión existentes.
     * @version 1.0
     * @date 2026/03/29
     * @return array Listado de los puestos en la comisión procesados.
     */
    public function getPositions() : array{
        return $this->userDao->getPositions();
    }
    /**
     * Obtiene los roles disponibles.
     * @version 1.0
     * @date 2026/03/14
     * @return array Listado de roles procesados.
     */
    public function getRoles() : array {
        return $this->userDao->getRoles();
    }

    /**
     * Obtiene los estados de usuario disponibles .
     * @version 1.0
     * @date 2026/03/14
     * @return array Listado de estados procesados.
     */
    public function getUserState() : array {
        return $this->userDao->getUserState();
    }

    /**
     * Valida y procesa la información para el registro de un nuevo usuario.
     * @version 1.3
     * @date 2026/03/14
     * @param array $data Conjunto de datos provenientes de la petición.
     * @return array Respuesta con el resultado del registro o mensaje de validación.
     */
    public function process(array $data) : array {
        try {
            $firstName  = $data['first_name'] ?? null;
            $middleName = $data['middle_name'] ?? ''; 
            $lastName   = $data['last_name'] ?? null;  
            $secondLast = $data['second_last_name'] ?? '';
            $email      = $data['email'] ?? null;
            $password   = $data['password'] ?? null;
            $roles    = $data['roles'] ;
          
            if (!$firstName || !$lastName || !$email || !$password || !$roles) {
                return Response::errorMessage(false, "Los campos obligatorios (First Name, Last Name, Email,Roles, Password) son requeridos.");
            }

            $roles = explode(",",$roles);
             
            foreach ($roles as $roleId) {
                if (!Validator::isNumber((string)$roleId)) {
                    return Response::errorMessage(false, "El ID de rol  no es un número válido.");
                }
            }

            $roles = implode(",", $roles);

            return $this->userDao->insertUser($firstName, $middleName, $lastName, $secondLast, $email, $password,$roles);

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        }
    }

    /**
     * Gestiona la eliminación de un usuario.
     * @version 1.1
     * @date 2026/03/14
     * @param string $id Identificador del usuario (proveniente de la URL o JSON).
     * @return array Confirmación de la operación o error de validación.
     */
    public function deleteUser(string $id) : array {
        try {
            $idUser = (int)$id;

            if ($idUser <= 0) {
                return Response::errorMessage(false, "El ID de usuario proporcionado no es válido.");
            }

            return $this->userDao->deleteUser($idUser);

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        }
    }
    /**
     * Obtiene los usuarios activos 
     * @version 1.0
     * @date 2026/03/14
     * @return array conjinto de usuarios activos
     */
    public function getUsers(int $page, ?string $activeUsers) : array {

        $limitUsers = Configurations::ITEMS_PER_PAGE;

        $page = Validator::clearHTML($page);

        if (!Validator::isNumber($page)) {
            return Response::errorMessage(false, "Número de página incorrecto");
        }

        if ($page < 1) {
            $page = 1;
        }

        $activeUsers = Validator::toBoolean($activeUsers);
        $page = (int)$page;
        $offset = ($page - 1) * $limitUsers;
       
        $users = $this->userDao->getUsers($limitUsers, $offset, $activeUsers);

        $totalResults = $users["total"];
        $numPages = ceil($totalResults / $limitUsers);
 
        return [
            "status" => true,
            "numberOfPages" => $numPages,
            "data" => $users["data"]
        ];
    }
    /**
     * Obtiene los tipos de mienbros 
     * @version 1.0
     * @date 2026/03/31
     * @return array catálogo de tipos de mienbros
     */
    public function getTypeMenbers() : array {
       return $this->userDao->getTypeMenbers();
    }
    /**
     * Obtiene la cantidad de usuarios activos  y usuarios inactivos
     * @version 1.0
     * @date 2026/03/14
     * @return array cantidad total de usuarios activos y desactivados
     */
    public function getUsersStats() : array {
       return $this->userDao->getUsersStats();
    }
    /**
     * Obtiene los roles de un usario autenticado
     * @version 1.0
     * @date 2026/03/14
     * @return array roles asociados al usuario autenticado
     */
    public function getUserRoles(): array {
        if (session_status() === PHP_SESSION_NONE) { 
            session_start(); 
        }

        if (!isset($_SESSION["ROLES"]) || !is_array($_SESSION["ROLES"])) {
            return ["status" => false,"roles" => [] ];
        }

        return ["status" => true,"roles" => $_SESSION["ROLES"]];
    }

    /**
     * Recupera el nombre del usuario almacenada en la sesión activa.
     * @return array Datos del usuario o estado de la sesión.
     */
    public function getUserSessionData() : array {
        try {
            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }

            if (isset($_SESSION["user_name"])) {
                return [
                    "status" => true,
                    "name"   => $_SESSION["user_name"]
                ];
            }

            return [
                "status"  => false, 
                "message" => "No hay una sesión activa."
            ];

        } catch (Throwable $e) {
            return [
                "status"  => false, 
                "message" => "Error de sesión: " . $e->getMessage()
            ];
        }
    }

    /**
     * Recupera la información del usuario.
     * @return array Datos del usuario.
     */
    public function getUserByID(string $id): array{
        try {
            $idUserS = (int)$id;

            if ($idUserS <= 0) {
                return Response::errorMessage(false, "El ID de usuario proporcionado no es válido.");
            }
            if (session_status() === PHP_SESSION_NONE) { 
                session_start(); 
            }
            $idUser = (int)$_SESSION["ID_USER"];
            return $this->userDao->getUserByID($id,$idUserS);

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        }
    }

    /**
     * Actualiza los roles de un usuario.
     * @return array Devuelve una descripción de la transacción finalizada.
     */
    public function updateUserRoles(string $id, array $roles): array{
        try{

            $idUser = (int)$id;

            foreach($roles as &$role){ 
                $role = (int)$role;
            }
            unset($role);

            return $this->userDao->updateUserRoles($idUser,$roles);

        }catch(Throwable $e){
            return Response::errorMessage(false, "Error " . $e->getMessage());
        }
    }

    /**
     * Se encarga de actualizar el puesto en la comisión del usuario.
     * @version 1.0
     * @since 2026/03/30
     * @return array Mensaje de éxito o fracaso junto a si fue exito o fracaso la operación.
     */
    public function updateUserPositions(string $id, string $position, string $membertype): array{
        try{

            $idUser = (int)$id;
            $idPosition = (int)$position;
            $idmemmberType = (int)$membertype;

            return $this->userDao->updateUserPositions($idUser,$idPosition,$idmemmberType);


        }catch(Throwable $e){
            return Response::errorMessage(false, "Error " . $e->getMessage());
        }
    }

    /**
     * Obtiene la cantidad de usuarios activos.
     * @version 1.0
     * @since 2026/04/01
     * @return array Total de usuarios activos
     */
    public function getCountActiveUsers(): array {
        try {
            return $this->userDao->getCountActiveUsers();
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene la cantidad de usuarios inactivos.
     * @version 1.0
     * @since 2026/04/01
     * @return array Total de usuarios inactivos
     */
    public function getCountInactiveUsers(): array {
        try {
            return $this->userDao->getCountInactiveUsers();
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene los usuarios con un puesto en la comisión mixta.
     * @version 1.0
     * @since 2026/04/07
     * @return array Todos los usuarios con un puesto en la comisión mixta.
     */
    public function getUsersWithPositions(): array {
        try {
            return $this->userDao->getUsersWithPositions();
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Actualiza un usuario con el estado de desactivado a activado.
     * @version 1.0
     * @since 2026/04/08
     * @return array resultado de la operación
     */
    public function reactiveUser(string $id): array{
        try{

            $idUser = (int)$id;
            return $this->userDao->reactiveUser($idUser);


        }catch(Throwable $e){
            return Response::errorMessage(false, "Error " . $e->getMessage());
        }
    }
}