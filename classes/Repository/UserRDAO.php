<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/EnviromentReader.php";

/**
 * Clase encargada del acceso a los datos relacionados con los usuarios.
 * @author agblandin@unah.hn
 * @version 1.1
 * @since 2026/02/25
 */
class UserRDAO {
    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    /**
     * Obtiene el listado de roles disponibles en el sistema.
     * @version 1.0
     * @return array Listado de roles con su ID y nombre.
     */
    public function getRoles() : array {
        $roles = []; 
        $connection = null;
        $sp = "CALL db_auth.SP_GET_ROLES()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->getIterator();

            foreach ($result as $row) {
                $roles[] = [
                    "id"   => $row['ID_ROLE'],
                    "name" => $row['NAME']
                ];
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }

        return $roles;
    }

    /**
     * Recupera los diferentes estados que puede tener un usuario.
     * @version 1.0
     * @return array Listado de estados de usuario.
     */
    public function getUserState() : array {
        $roles = []; 
        $connection = null;
        $sp = "CALL db_auth.SP_GET_USER_STATES()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->getIterator();

            foreach ($result as $row) {
                $roles[] = [
                    "id"   => $row['ID_USER_STATE'],
                    "name" => $row['NAME']
                ];
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }

        return $roles;
    }

    /**
     * Realiza el registro de un nuevo usuario utilizando encriptación por semillas de entorno.
     * @version 1.1
     * @param string $firstName Primer nombre del usuario.
     * @param string $middleName Segundo nombre del usuario.
     * @param string $lastName Primer apellido del usuario.
     * @param string $secondLast Segundo apellido del usuario.
     * @param string $email Correo electrónico institucional o personal.
     * @param string $pass Contraseña de acceso.
     * @param int $idState Identificador del estado inicial.
     * @return array Resultado de la operación e ID generado.
     */
    public function insertUser(string $firstName, string $middleName, string $lastName, string $secondLast, string $email, string $pass, string $roles) : array {
        $connection = null;
        $sp = "CALL db_auth.SP_INSERT_USER(?,?,?,?,?,?,?,?,?)";

        try {
            $data = EnviromentReader::read();
            $seedEmail = trim($data['SEED_EMAIL']);
            $seedPass = trim($data['SEED_PASS']);

            $connection = $this->con->getConnection();
            $resultdb = $connection->execute_query($sp, [$firstName, $middleName, $lastName, $secondLast, $email, $pass, $roles, $seedEmail, $seedPass]);

            if ($row = $resultdb->fetch_assoc()) {
                return [
                    "status"  => true,
                    "ID_USER" => $row['ID_USER']
                ];
            }   
            return Response::errorMessage(false, "No se pudo obtener el ID del usuario");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }

       // La siguiente línea devuelve error y creo que no es necesaria  
       // return $result;
    }

    /**
     * Elimina  un usuario de la base de datos mediante su ID.
     * @version 1.0
     * @param int $id Identificador único del usuario a eliminar.
     * @return array Estado de la eliminación y mensaje informativo.
     */
    public function deleteUser(int $id) : array {
        $connection = null;
        $sp = "CALL db_auth.SP_DELETE_USER(?)";

        try {
            $connection = $this->con->getConnection();
            $connection->execute_query($sp, [$id]);       

            if ($connection->affected_rows > 0) {
                return Response::errorMessage(true, "usuario eliminado correctamente");
            } else {
                return Response::errorMessage(true, "No exite el id");
            }
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    /**
     * Obtiene todos los usuarios activos con su información y roles.
     * @version 1.0
     * @return array Listado de usuarios o mensaje de error.
     */
    public function getActiveUsers() : array {
        $users = [];
        $connection = null;
        $data = EnviromentReader::read();
        $seedEmail = trim($data['SEED_EMAIL']);
        $sp = "CALL db_auth.SP_GET_ACTIVE_USERS(?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp,[$seedEmail])->getIterator();

            foreach ($result as $row) {
                $users[] = [
                    "id"          => $row["id"],
                    "first_name"  => $row["first_name"],
                    "middle_name" => $row["middle_name"] ?? "",
                    "last_name"   => $row["last_name"],
                    "second_last" => $row["second_last"] ?? "",
                    "email"       => $row["email"],
                    "state"       => $row["state"],
                    "roles"       => $row["roles"]
                ];
            }
            return ["status"=>true,"data"=>$users];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error al obtener usuarios: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    /**
     * Obtiene de la BD la cantidad de usuarios registrados.
     * @version 1.0
     * @return array cantidad total de usuarios activos y desactivados
     */
    public function getUsersStats() : array {
        $connection = null;
        $sp = "CALL db_auth.SP_GET_USER_STATS()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->fetch_assoc();
            
            return ["status"=>true,"active_users"=>$result["active_count"],"inactive_users"=>$result["inactive_count"]];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error al obtener usuarios: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    public function getUserByID(int $id): array{
        $connection = null;
        $query = "SELECT 
                u.ID_USER, 
                CONCAT_WS(' ', u.FIRST_NAME, u.MIDDLE_NAME, u.LAST_NAME, u.SECOND_LAST_NAME) AS FULL_NAME,
                GROUP_CONCAT(r.NAME SEPARATOR ',') AS ROLES
              FROM db_auth.USER u
              INNER JOIN db_auth.USER_ROLE ur ON u.ID_USER = ur.ID_USER
              INNER JOIN db_auth.ROLE r ON ur.ID_ROLE = r.ID_ROLE
              WHERE u.ID_USER = ?
              GROUP BY u.ID_USER";

        try {
            $connection = $this->con->getConnection();
            $queryJob = $connection->prepare($query);
            $queryJob->bind_param("i",$id);
            $queryJob->execute();
            $result = $queryJob->get_result()->fetch_assoc();

            if ($result) {
                if ($result) {
                    return [
                "status" => true,
                "data" => [
                    "id"        => $result["ID_USER"],
                    "full_name" => $result["FULL_NAME"],
                    "roles"     => $result["ROLES"]
                    ]
                ];
            }

            }
            return ["status" => false, "message" => "Usuario no encontrado"];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error: " . $e->getMessage());
        } finally {
            if ($connection) $connection->close();
        }
    }

}