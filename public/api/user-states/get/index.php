<?php 
require_once __DIR__."../../../../../classes/Controllers/UserController.php";
 
header("Content-Type:application/json");

$pathInfo =  $_SERVER['PATH_INFO'] ?? '';
// getUser/ID
$params = explode('/',trim($pathInfo, '/'));

$action = $params[0] ?? null;
$id = $params[1] ?? null;

if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $users = new UserController();

    if($action == 'getUser'){

        if($id){
            $users->getUserByID($id); 
            
        }else{
            echo json_encode(["status"=>false,"message"=>"Se necesita el ID del usuario"]);
        }

    }else{
        $users->getUserState();
    }
   
}