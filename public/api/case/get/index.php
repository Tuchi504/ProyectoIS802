<?php 
require_once __DIR__."../../../../../classes/Controllers/CaseController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET') {
    //Leer parámetros de la URL (no QueryParams)
    $url = $_SERVER['PATH_INFO'];
    if (isset($url) && ($url == '/search' || $url == '/search/')) {
        $case = new CaseController();
        $case->getCasesByIdOrTitle();
    } else {
        $case = new CaseController();
        $case->getCases();
    }
}