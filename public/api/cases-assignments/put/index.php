<?php 
require_once __DIR__."../../../../../classes/Controllers/CaseController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'PUT'){
    $case = new CaseController();
    $case->assignCaseToMe();
}