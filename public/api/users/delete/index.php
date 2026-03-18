<?php 
require_once __DIR__."../../../../../classes/Controllers/UserController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'DELETE'){
    $evidence = new UserController();
    $evidence->deleteUser();
   
}