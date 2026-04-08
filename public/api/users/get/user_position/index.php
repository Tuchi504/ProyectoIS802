<?php 
require_once __DIR__."../../../../../../classes/Controllers/UserController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $users = new UserController();
    $users->getUsersWithPositions();   
}