<?php 
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
require_once __DIR__."../../../../../classes/Controllers/EvidenceController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'DELETE'){
    $evidence = new EvidenceController();
    $evidence->discardEvidence();
}