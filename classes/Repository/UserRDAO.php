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
     * Obtiene de la BD los puestos de la comisión.
     * @version 1.0
     * @return array puestos de la comision con su nombre e ID asociados.
     */
    public function getPositions(): array {
        $positions = []; 
        $connection = null;
        $sp = "CALL db_auth.SP_GET_COMMISSION_POSITIONS()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->getIterator();

            foreach ($result as $row) {
                $positions[] = [
                    "id"   => $row['ID_COMMISSION_POSITION'],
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

        return $positions;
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
        $sp = "CALL db_auth.SP_DEACTIVATE_USER(?)";

        try {
            $connection = $this->con->getConnection();
            $connection->execute_query($sp, [$id]);       

            return ["status" => true, "message" => "Usuario desactivado correctamente."];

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
    public function getUsers(int $limit, int $offset, bool $userACtive) : array {

        $connection = null;
        $sp = "CALL db_auth.SP_GET_USERS_FILTERED(?,?,?,?)";

        try {
            $connection = $this->con->getConnection();
            $env = EnviromentReader::read();
            $seedEmail = trim($env['SEED_EMAIL']);
            $activeParam = $userACtive ? 1 : 0;
            $data = [];
            $totalRecords = 0;

            $result = $connection->execute_query($sp, [$limit, $offset, $activeParam,$seedEmail]);

            foreach ($result as $row) {
                $totalRecords = (int)$row["TOTAL_RECORDS"];

                $data[] = [
                    "id"        => $row["ID_USER"],
                    "first_name"=> $row["FIRST_NAME"],
                    "middle_name"=> $row["MIDDLE_NAME"],
                    "last_name" => $row["LAST_NAME"],
                    "second_last"=> $row["SECOND_LAST_NAME"],
                    "email"     => $row["EMAIL"],
                    "roles"     => $row["ROLES"],
                    "state"     => $row["STATE"],
                ];
                
            }
         
            return [
                "status" => true,
                "total"  => $totalRecords,
                "data"   => array_values($data)
            ];

        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error en DAO: ".$e->getMessage());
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
     /**
     * Obtiene de la BD los tipos de miembros de comisión.
     * @version 1.0
     * @return array listado de tipos de miembros
     */
    public function getTypeMenbers() : array {
        $connection = null;
        $sp = "CALL db_auth.SP_GET_COMMISSION_MEMBER_TYPES()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);

            $data = [];

            foreach ($result as $row) {
                $data[] = [
                    "idMemberType" => $row["ID_MEMBER_TYPE"],
                    "name" => $row["NAME"]
                ];
            }

            return ["status" => true,"data" => $data];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error al obtener tipos de miembros: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Obtiene de la BD la información del usuario.
     * @version 2.0
     * @return array informacion del usuario.
     */
    public function getUserByID(int $id,int $idUserS): array {
        $connection = null;
        $sp = "CALL db_auth.SP_GET_USER_BY_ID(?,?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$id,$idUserS]);       

            foreach ($result as $row) {

                return [
                    "status" => true,
                    "data" => [
                        "id"        => $row["ID_USER"], 
                        "full_name" => $row["FULL_NAME"],
                        "roles"     => $row["ROLES"],
                        "position"  => $row["COMMISSION_POSITION"],
                        "type_user" => $row["MEMBER_TYPE"],
                        "start_date" => $row["POSITION_START_DATE"]
                    ]
                ];
            }
            
            return ["status" => false, "message" => "Usuario no encontrado"];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error: " .$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Se encarga de actualizar los roles de un usuario, asegurandose que no quede un rol huerfano en la base.
     * @version 1.0
     * @return array información de como finalizó la transacción de actualización de roles.
     */
    public function updateUserRoles(int $idUser,array $roles): array{

        $connection = null;
        $rolesString = implode(',', $roles);

        try {
            $connection = $this->con->getConnection();
            
            $query = "CALL db_auth.SP_UPDATE_USER_ROLES(?, ?, @p_status, @p_message)";
            $stmt = $connection->prepare($query);
            $stmt->bind_param("is", $idUser, $rolesString);
            $stmt->execute();
            $result = $connection->query("SELECT @p_status AS status, @p_message AS message")->fetch_assoc();

            return [
                "status"  => (bool)$result['status'],
                "message" => $result['message']
            ];

        } catch (Throwable $e) {
            if ($connection) {
                $connection->rollback();
            };
            return Response::errorMessage(false, "Error al actualizar: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
        
    }
    
    /**
     * Se encarga de actualizar el puesto de la comisión de un usuario y manejar los errores que pueda haber por ello.
     * @version 1.0
     * @return array Se muestra si se hizo con exito o no la operación así como un mensaje asociado al mismo.
     */
    public function updateUserPositions(int $idUser,int $idPosition, int $idmemberType): array {
        $connection = null;

        try {
            
        $connection = $this->con->getConnection();

        $query = "CALL db_auth.SP_UPDATE_USER_COMMISSION_POSITION(?, ?, ?, @p_status, @p_message)";
        $stmt = $connection->prepare($query);
        $stmt->bind_param("iii", $idUser, $idPosition, $idmemberType);
        $stmt->execute();
        $result = $connection->query("SELECT @p_status AS status, @p_message AS message")->fetch_assoc();

        return [
            "status"  => (bool)$result['status'],
            "message" => $result['message']
        ];

        } catch (\Throwable $e) {
            if ($connection) {
                $connection->rollback();
            };
            return Response::errorMessage(false, "Error al actualizar: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }

    }
    
    /**
     * Obtiene la cantidad de usuarios activos en el sistema.
     * @version 1.0
     * @since 2026/04/01
     * @return array Resultado con total de usuarios activos
     */
    public function getCountActiveUsers(): array {
        $connection = null;
        $sp = "CALL db_auth.SP_GET_COUNT_ACTIVE_USERS()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);

            if ($result && $row = $result->fetch_assoc()) {
                return [
                    "status" => true,
                    "total" => (int)$row["total_active_users"]
                ];
            }
            return Response::errorMessage(false, "No se pudo obtener el conteo");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Obtiene la cantidad de usuarios inactivos en el sistema.
     * @version 1.0
     * @since 2026/04/01
     * @return array Resultado con total de usuarios inactivos
     */
    public function getCountInactiveUsers(): array {
        $connection = null;
        $sp = "CALL db_auth.SP_GET_COUNT_INACTIVE_USERS()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);

            if ($result && $row = $result->fetch_assoc()) {
                return [
                    "status" => true,
                    "total" => (int)$row["total_inactive_users"]
                    ];
            }

            return Response::errorMessage(false, "No se pudo obtener el conteo");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Obtiene los usuarios que tiene un puesto en la comisión mixta.
     * @version 1.0
     * @since 2026/04/01
     * @return array Resultado con los usuarios con un puesto en la comisión mixta junto a otra información.
     */
    public function getUsersWithPositions(): array {
        $connection = null;
        $sp = "CALL db_auth.SP_GET_ACTIVE_COMMISSION_USERS(?)";
        $data = [];

        try {
            $connection = $this->con->getConnection();
            $env = EnviromentReader::read();
            $seedEmail = trim($env['SEED_EMAIL']);

            $result = $connection->execute_query($sp,[$seedEmail]);  

            foreach ($result as $row) {
                $data[] = [
                    "full_name" => $row['full_name'],
                    "roles"     => $row['roles'],
                    "position"  => $row['position'],
                    "type_user" => $row['type_user'],
                    "email"     => $row['email']
                ];
            }

            return [
                "status" => true,
                "data"   => $data
            ];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error: " .$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Actualiza el estado de usuario de desactivado a activado.
     * @version 1.0
     * @since 2026/04/01
     * @return array Resultado con confirmación de operación.
     */
    public function reactiveUser(int $idUser): array {
        $connection = null;
        $sp = "CALL db_auth.SP_ACTIVATE_USER(?)";
        try {
            $connection = $this->con->getConnection();
            $connection->execute_query($sp, [$idUser]);
            return [
                "status"  => true,
                "message" => "Usuario activado correctamente."
            ];
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    
}