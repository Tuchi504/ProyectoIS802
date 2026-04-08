<?php 
require_once __DIR__."/../../../../../classes/Controllers/EvidenceController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'POST'){
    $report = new EvidenceController();
    $report->discardEvidencesOfReport();
   
}