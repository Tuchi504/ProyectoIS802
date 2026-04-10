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
     * Endpoint para obtener el catálogo de puestos de la comisión existentes mediante una petición GET.
     * @version 1.0
     * @date 2026/03/29
     */
    public function getPositions(){
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
           $result = $this->userProcces->getPositions();
           echo json_encode($result);
           
        } else {
           echo Response::errorMethod();
        } 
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
    public function deleteUser(string $id) {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == 'DELETE') {
            $result = $this->userProcces->deleteUser($id);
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

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                $page = $_GET["page"] ?? 1;
                $boolActiveUsers = $_GET["boolActiveUsers"] ?? "";

                $result = $this->userProcces->getUsers($page, $boolActiveUsers);
                echo json_encode($result, JSON_UNESCAPED_UNICODE);

            } catch (Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        }
    }
    /**
     * Método para obtener los tipos de mienbros
     * @version 1.0
     * @date 2026/03/31
     */
    public function getTypeMenbers() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == 'GET') {
            $result = $this->userProcces->getTypeMenbers();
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

    /**
     * Método para obtener la infomrmación de un usuario por su id.
     * @version 1.0
     * @date 2026/03/27
     */
    public function getUserByID($id){
        header("Content-Type: application/json");
        if(!empty($id)){

            $result = $this->userProcces->getUserByID($id);
            echo json_encode($result);

        }else{
            echo json_encode(["status"=>false,"message"=>"ID vacio o invalido"]);
        }

    }

    /**
     * Método que se encarga de actualizar los roles de un usuario.
     * @version 1.0
     * @date 2026/03/28
     */
    public function updateUserRoles(){
        header("Content-Type: application/json");
        if($_SERVER['REQUEST_METHOD'] == 'PUT'){
            $json = file_get_contents('php://input');
            $data = json_decode($json,true);

            if($data['id_user'] && $data['roles']){
                $result = $this->userProcces->updateUserRoles($data['id_user'],$data['roles']);
                echo json_encode($result);
            }else{
                echo json_encode(["status" => false, "message" => "Datos incompletos"]);
            }
        }else{
            echo Response::errorMethod();
        }


    }

    /**
     * Método que se encarga de actualizar el puesto de la comisión de un usuario.
     * @version 1.0
     * @date 2026/03/30
     */
    public function updateUserPositions(){
        header("Content-Type: application/json");
        if($_SERVER['REQUEST_METHOD'] == 'PUT'){
            $json = file_get_contents('php://input');
            $data = json_decode($json,true);

            if($data['id_user'] && $data['position_id'] && $data['membertype_id']){
                $result = $this->userProcces->updateUserPositions($data['id_user'],$data['position_id'],$data['membertype_id']);
                echo json_encode($result);
            }else{
                echo json_encode(["status"=> false, "message"=>"Datos incompletos"]);
            }

        }else{
            echo Response::errorMethod();
        }
    }

    /**
    * Obtiene la cantidad de usuarios activos.
    * @version 1.0
    * @since 2026/04/01
    */
    public function getCountActiveUsers() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->userProcces->getCountActiveUsers();
            echo json_encode($result);
        } else {
            echo json_encode(Response::errorMethod());
        }
    }

    /**
     * Obtiene la cantidad de usuarios inactivos.
     * @version 1.0
     * @since 2026/04/01
     */
    public function getCountInactiveUsers() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->userProcces->getCountInactiveUsers();
            echo json_encode($result);
        } else {
            echo json_encode(Response::errorMethod());
        }
    }

    /**
     * Obtiene los usuarios con puestos en la comision.
     * @version 1.0
     * @since 2026/04/08
     */
    public function getUsersWithPositions(){
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->userProcces->getUsersWithPositions();
            echo json_encode($result);
        } else {
            echo json_encode(Response::errorMethod());
        }
    }

    /**
     * Cambia el estado de un usuario de desactivado a activado.
     * @version 1.0
     * @since 2026/04/08
     */
    public function reactiveUser(){
        header("Content-Type: application/json");
        if($_SERVER['REQUEST_METHOD'] == 'PUT'){
            $json = file_get_contents('php://input');
            $data = json_decode($json,true);

            if($data['id_user']){
                $result = $this->userProcces->reactiveUser($data['id_user']);
                echo json_encode($result);
            }else{
                echo json_encode(["status"=> false, "message"=>"ID no encontrado"]);
            }

        }else{
            echo Response::errorMethod();
        }
    }

    /**
     * Obtiene los roles asociado a un usuario autenticado 
     * @version 1.0
     * @since 2026/04/01
     */
    public function getUserRoles(){
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->userProcces->getUserRoles();
            echo json_encode($result);
        } else {
            echo json_encode(Response::errorMethod());
        }
    }
}