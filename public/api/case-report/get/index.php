<?php 
require_once __DIR__."../../../../../classes/Controllers/ReportController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $report = new ReportController();
    $block = false;
    $report->getReportEvidence($block);
}