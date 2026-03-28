<?php 

include_once __DIR__."/../Services/UserProcess.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Controlador encargado de gestionar las peticiones HTTP relacionadas con el módulo de usuarios.
 * @version 1.1
 * @since 2026/02/25
 * @date 2026/03/14
 */
class UserController {

    private $userProcces;

    public function __construct() {
        $this->userProcces = new UserProcess();
    }

    /**
     * Endpoint para obtener el catálogo de roles mediante una petición GET.
     * @version 1.0
     * @date 2026/03/14
     */
    public function getRoles() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
           $result = $this->userProcces->getRoles();
           echo json_encode($result);
           
        } else {
           echo Response::errorMethod();
        }  
    }

    /**
     * Método para obtener los estados de usuario permitidos mediante una petición GET.
     * @version 1.0
     * @date 2026/03/14
     */
    public function getUserState() {
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->userProcces->getUserState();
            echo json_encode($result);
            
        } else {
           echo Response::errorMethod();
        }  
    }

    /**
     * Método para procesar el registro de un nuevo usuario mediante una petición POST.
     * @version 1.1
     * @date 2026/03/14
     */
    public function createUser() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            $data = json_decode(file_get_contents('php://input'), true);
            $result = $this->userProcces->process($data);
            echo json_encode($result);
            
        } else {
           echo Response::errorMethod();
        }  
    }
    
    /**
     * Método para eliminar un usuario mediante una petición DELETE.
     * @version 1.1
     * @date 2026/03/14
     */
    public function deleteUser() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == 'DELETE') {
            $idUser = $_GET["id"];
            $result = $this->userProcces->deleteUser($idUser);
            echo json_encode($result);
            
        } else {
           echo Response::errorMethod();
        }  
    }
    /**
     * Método para obtener los usuarios registrados
     * @version 1.0
     * @date 2026/03/20
     */
    public function getUsers() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == 'GET') {
            $result = $this->userProcces->getUsers();
            echo json_encode($result);
            
        } else {
           echo Response::errorMethod();
        }  
    }
    /**
     * Método para obtener la cantidad  usuarios activos y desactivados registrados en el sistema
     * @version 1.0
     * @date 2026/03/20
     */
    public function getUsersStats() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == 'GET') {
            $result = $this->userProcces->getUsersStats();
            echo json_encode($result);
            
        } else {
           echo Response::errorMethod();
        }  
    }

    public function getUserByID($id){
        header("Content-Type: application/json");
        if(!empty($id)){

            $result = $this->userProcces->getUserByID($id);
            echo json_encode($result);

        }else{
            echo json_encode(["status"=>false,"message"=>"ID vacio o invalido"]);
        }

    }

}