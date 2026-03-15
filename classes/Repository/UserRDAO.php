<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/EnviromentReader.php";

/**
 * Clase encargada del acceso a los datos relacionados con los usuarios.
 * @version 1.1
 * @since 2026/02/25
 * @date 2026/03/14
 */
class UserRDAO {
    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    /**
     * Obtiene el listado de roles disponibles en el sistema.
     * @version 1.0
     * @date 2026/03/14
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
     * @date 2026/03/14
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
     * @date 2026/03/14
     * @param string $firstName Primer nombre del usuario.
     * @param string $middleName Segundo nombre del usuario.
     * @param string $lastName Primer apellido del usuario.
     * @param string $secondLast Segundo apellido del usuario.
     * @param string $email Correo electrónico institucional o personal.
     * @param string $pass Contraseña de acceso.
     * @param int $idState Identificador del estado inicial.
     * @return array Resultado de la operación e ID generado.
     */
    public function insertUser(string $firstName, string $middleName, string $lastName, string $secondLast, string $email, string $pass, int $idState) : array {
        $result = []; 
        $connection = null;
        $sp = "CALL db_auth.SP_INSERT_USER(?,?,?,?,?,?,?,?,?)";

        try {
            $data = EnviromentReader::read();
            $seedEmail = trim($data['SEED_EMAIL']);
            $seedPass = trim($data['SEED_PASS']);

            $connection = $this->con->getConnection();
            $resultdb = $connection->execute_query($sp, [$firstName, $middleName, $lastName, $secondLast, $email, $pass, $idState, $seedEmail, $seedPass]);

            foreach ($resultdb as $row) {
                $result[] = [
                    "status"   => true,
                    "ID_USER"   => $row['ID_USER'],
                ];
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }

        return $result;
    }

    /**
     * Elimina  un usuario de la base de datos mediante su ID.
     * @version 1.0
     * @date 2026/03/14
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
}