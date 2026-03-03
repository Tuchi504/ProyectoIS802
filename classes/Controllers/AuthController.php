<?php 

include_once __DIR__."/../Services/Auth.php";

/**
 * Controlador encargado de gestionar los procesos de autenticación del sistema.
 * @author agblandin@unah.hn
 * @version 2.0
 * @since 2026/02/27
 * @date 2026/03/01
 */
class AuthController{

    private $authService ;

    /**
     * Constructor de la clase que inicializa la instancia del servicio de autenticación.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/27
     */
    public function __construct(){
      $this->authService = new Auth();
    }

    /**
     * Método que gestiona el inicio de sesión mediante una petición POST, procesando credenciales en formato JSON.
     * * @author agblandin@unah.hn
     * @version 2.0
     * @since 2026/02/27
     * @date 2026/03/01
     */
    public function authLogin() : void {
        if($_SERVER["REQUEST_METHOD"] == "POST"){
            $data = json_decode(file_get_contents("php://input"),true);
            $user = $data["email"];
            $password = $data["password"];
           

            header("Content-Type: application/json");
            echo json_encode($this->authService->procces($user,$password));
            
        }
        
    }


}