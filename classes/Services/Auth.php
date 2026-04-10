<?php
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Models/User.php";
include_once __DIR__."/../Repository/AuthDAO.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Clase de servicio encargada de la lógica de negocio para la autenticación de usuarios.
 * @author agblandin@unah.hn
 * @version 3.0
 * @since 2026/02/28
 */
class Auth {

    private $validator;
    private $userDAO;

    /**
     * Constructor que inicializa las dependencias necesarias para la validación y el acceso a datos.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     */
    public function __construct(){
       $this->validator = new Validator();
       $this->userDAO = new AuthDAO();
    }
    
    /**
     * verifica el formato del correo y limipia los valores de iniciio de sesión antes de proceder con la autenticación.
     * @author agblandin@unah.hn
     * @version 2.0
     * @since 2026/02/01
     * @param string $email Correo electrónico proporcionado por el usuario.
     * @param string $password Contraseña proporcionada por el usuario.
     * @return array Respuesta con el estado del proceso o mensajes de error.
     */
    public function proccess(string $email,string $password) : array {
        
        if (empty($email) || empty($password)){
            return Response::errorMessage(false,"Llene todos los campos!");
        }

            $email = $this->validator->clearHtml($email);
            $password = $this->validator->clearHtml($password);
            
            if (!$this->validator->isEmail($email)){
                return Response::errorMessage(false,"Formato de correo inválido!");
            }
                
            $result=  $this->authUser($email,$password);
            if ($result['status']) {
               $this->createSession($result);
            }
                
            return $result;
    }

    /**
     * Método interno para validar la existencia del usuario.
     * @author agblandin@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @param string $email Email ya validado.
     * @param string $password Contraseña del usuario.
     * @return array Resultado de la validación y estado de la cuenta.
     */
    private function authUser(string $email, string $password) : array {

        $user = new User($email,$password);
        $result = $this->userDAO->validateUser($user);

        return $result;
    }

    /**
     * Inicializa la sesión de PHP y almacena  datos  del usuario.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/14
     * @param array $data Arreglo con la información dle usuario.
     */
    private function createSession(array $data): void {
        if (session_status() === PHP_SESSION_NONE) { 
            session_start(); 
        }
        $_SESSION['AUTH'] = true;
        $_SESSION['ID_USER'] = $data["id_user"];
        $_SESSION['USER_NAME'] = $data['name_user'];
        $_SESSION['ROLES'] = $data['roles'];
        $_SESSION['PERMISSIONS'] = $data['permissions'];
    }
    
    /**
     * Finaliza la sesión actual elimina las variables de sesión y destruye los datos en el servidor.
     * @author @https://www.php.net/manual/en/function.session-destroy.php
     * @version 1.0
     * @since 2026/03/14
     */
    public function deleteSession() : array {
        if (session_status() === PHP_SESSION_NONE) { 
            session_start(); 
        }

        $_SESSION = array();

        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(
                session_name(), 
                '', 
                time() - 42000,
                $params["path"], 
                $params["domain"],
                $params["secure"], 
                $params["httponly"]
            );
        }

        session_destroy();
        return ["status" => true];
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
                return ["status" => true,"name"   => $_SESSION["user_name"]];
            }

            return Response::errorMessage(false,"No hay una sesión activa");

        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error de sesión: ".$e->getMessage());
        }
    }
}