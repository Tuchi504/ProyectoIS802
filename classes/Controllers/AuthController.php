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

    private $authService;

    /**
     * Constructor de la clase que inicializa la instancia del servicio de autenticación.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/27
     */
    public function __construct() {
      $this->authService = new Auth();
    }

    /**
     * Método que gestiona el inicio de sesión mediante una petición POST, procesando credenciales en formato JSON.
     * * @author agblandin@unah.hn
     * @version 2.1
     * @since 2026/02/27
     * @date 2026/03/01
     */
    public function authLogin(){
        header("Content-Type: application/json");
        
        if($_SERVER["REQUEST_METHOD"] == "POST"){
            try{
                $data = json_decode(file_get_contents("php://input"),true);
                
                if(isset($data["email"]) && isset($data["password"])){
                    
            $user = $data["email"];
            $password = $data["password"];
                echo json_encode($this->authService->proccess($user,$password));
                }else{
                    echo json_encode(["status"=>false,"message"=>"Datos vacios"]);
                }
                
            }catch(Throwable $e){
             echo json_encode(["status"=>false,"message"=>"Formato incorrecto"]);
        
            }
        }else {
            echo json_encode([
                "status" => false, 
                "message" => "Método no permitido"
            ]);
        }
        
    }
    
    /**
     * Método para obtener el nombre del usuario desde la sesión.
     */
    public function getSessionName() {
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->authService->getUserSessionData();
            echo json_encode($result);
        } else {
            echo Response::errorMethod();
        }
    }
    
   /**
     * Método cerrar la sesion activa
     */
    public function logout() {
        header("Content-Type: application/json");

        if($_SERVER["REQUEST_METHOD"] == "DELETE"){
            $result = $this->authService->deleteSession();
            echo json_encode($result);
        }
        
    }

}