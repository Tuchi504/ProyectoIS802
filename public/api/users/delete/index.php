<?php 
require_once __DIR__."../../../../../classes/Controllers/UserController.php";

header("Content-Type:application/json");

$pathInfo =  $_SERVER['PATH_INFO'] ?? '';

$params = explode('/',trim($pathInfo, '/'));

$action = $params[0] ?? null;
$id = $params[1] ?? null;

if($_SERVER['REQUEST_METHOD'] == 'DELETE'){
    $evidence = new UserController();
    $evidence->deleteUser($id);
   
}