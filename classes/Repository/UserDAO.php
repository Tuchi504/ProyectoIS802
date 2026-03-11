<?php

include_once __DIR__."/../Models/User.php";
include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/EnvironmentReader.php";

/**
 * Clase encargada del acceso a los datos del usuario.
 * @version 1.2
 * @since 2026/02/28
 * @date 2026/03/05
 */
class UserDAO {

    /**
     * @var ConnectionBD Instancia de la clase de conexión a la base de datos.
     */
    private $con;

    /**
     * Constructor de la clase que inicializa el objeto de conexión.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/28
     */
    public function __construct(){
        $this->con = new ConnectionBD();
    }

    /**
     * Valida la identidad de un usuario comparando sus credenciales mediante el SP.
     * @author agblandin@unah.hn
     * @version 1.2
     * @since 2026/03/01
     * @param User $user Instancia del modelo User con email y password.
     * @return array Arreglo con el estado de la autenticación, mensaje, rol y permisos del usuario.
     */
    public function validateUser(User $user) {
        try {
            $data = EnviromentReader::read();
            $seedEmail = trim($data['SEED_EMAIL']);
            $seedPass = trim($data['SEED_PASS']);
            
            $email = $user->getEmail();
            $password = $user->getPassword();

            $sql = "CALL db_auth.SP_AUTHENTICATION(?,?,?,?)";
            $connection = $this->con->getConnection();
            $stmt = $connection->prepare($sql);

            $stmt->bind_param("ssss", $email, $password, $seedEmail, $seedPass);
            $stmt->execute();
            $result = $stmt->get_result();

            $permissions = [];
            $userData = null;
            $row = $result->fetch_assoc();

            while ($row) {
                if (!$userData) {
                    $userData = [
                        "id" => $row['ID_USER'],
                        "name" => $row['FIRST_NAME']." ".$row['LAST_NAME'],
                        "role" => $row['ROLE_NAME'],
                        "state" => $row['STATE_NAME']
                    ];
                }
                $permissions[] = $row['PERMISSION_NAME'];
                $row = $result->fetch_assoc();
            }
             echo $row;
            if ($userData) {
                if (session_status() === PHP_SESSION_NONE) { 
                    session_start(); 
                }
                
                $_SESSION['AUTH'] = true;
                $_SESSION['ROLE'] = $userData['role'];
                $_SESSION['PERMISSIONS'] = $permissions;
                $_SESSION['USER_NAME'] = $userData['name'];

                return [
                    "status" => true,
                    "message" => "Bienvenido " . $userData['name'],
                    "role" => $userData['role'],
                    "name_user" => $userData['name'],
                    "permissions" => $permissions
                ];
            }

            return ["status" => false, "message" => "Credenciales incorrectas"];

        } catch(Throwable $e) {
            return ["status" => false, "message" => "Error en el servidor ".$e->getMessage()];
        }
    }
    
    /**
     * Ejecuta una consulta SQL directa y retorna el conjunto de resultados.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     * @param string $query Sentencia SQL a ejecutar.
     * @throws Exception Si la ejecución de la consulta falla.
     * @return mysqli_result Resultado de la consulta.
     */
    public function executeQuery(string $query): mysqli_result {
        $connection = $this->con->getConnection();
        $result = $connection->query($query);

        if (!$result) {
            throw new Exception("Error en la ejecución de la base de datos");
        }

        return $result;
    }
}