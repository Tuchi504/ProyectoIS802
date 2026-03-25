<?php 
require_once __DIR__."../../../../../../classes/Controllers/AuthController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $auth = new AuthController();
    $auth->getSessionName();
   
}