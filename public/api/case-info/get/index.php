<?php 
require_once __DIR__."../../../../../classes/Controllers/CaseInfoController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $case = new CaseInfoController();
    $case->getCaseInfo();
}