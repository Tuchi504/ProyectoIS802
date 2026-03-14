<?php 

include_once __DIR__."/../Services/UserProcess.php";
include_once __DIR__."/../Utils/Response.php";

class UserController {

    private $userProcces;

    public function __construct() {
        $this->userProcces = new UserProcess();
    }

    public function getRoles() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
           $result=  $this->userProcces->getRoles();
           echo json_encode($result);
           
        }else{
           echo Response::errorMethod();
        }  
    }

    
}