<?php

include_once __DIR__."/../Models/User.php";
include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/EnviromentReader.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Clase encargada del acceso a los datos del usuario.
 * @author agblandin@unah.hn
 * @version 1.2
 * @since 2026/02/28
 * @date 2026/03/05
 */
class AuthDAO {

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
        $connection = null;
        try {
            $data = EnviromentReader::read();
            $seedEmail = trim($data['SEED_EMAIL']);
            $seedPass = trim($data['SEED_PASS']);
            
            $email = $user->getEmail();
            $password = $user->getPassword();

            $sql = "CALL db_auth.SP_AUTHENTICATION(?,?,?,?)";
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sql,[$email,$password,$seedEmail,$seedPass]);

            $permissions = [];
            $roles = [];
            $userData = null;
            foreach ($result as $row) {
                if (!$userData) {
                    $userData = [
                        "id"    => $row['ID_USER'],
                        "name"  => $row['FIRST_NAME']." ".$row['LAST_NAME'],
                        "state" => $row['STATE_NAME']
                    ];
                }

                if (!in_array($row['ROLE_NAME'], $roles)) {
                    $roles[] = $row['ROLE_NAME'];
                }

                if (!in_array($row['PERMISSION_NAME'], $permissions)) {
                    $permissions[] = $row['PERMISSION_NAME'];
                }
            }

            if ($userData) {
                return [
                    "status"      => true,
                    "id_user"    => $userData["id"],
                    "name_user"   => $userData['name'],
                    "roles"       => $roles,
                    "permissions" => $permissions
                ];
            }

            return Response::errorMessage(false,"Credenciales incorrectas");

        } catch(Throwable $e) {
            return Response::errorMessage(false,"Error en el servidor ".$e->getMessage());
        }finally{
          if($connection instanceof mysqli){
            $connection->close();
          }
        }
    }
  
}