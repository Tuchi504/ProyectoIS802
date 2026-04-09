<?php 
require_once __DIR__."../../../../../classes/Controllers/UserController.php";

header("Content-Type:application/json");

if($_SERVER['REQUEST_METHOD'] == 'PUT'){
    
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    $users = new UserController();

    if($data['action']=='updateRoles'){
        $users->updateUserRoles();
    }else if($data['action']=='updatePositions'){
        $users->updateUserPositions();
    }else if($data['action']=='reactivate_user'){
        $users->reactiveUser();
    }
   
}