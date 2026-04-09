<?php

require_once __DIR__ . "../../../../../classes/Controllers/ReportController.php";

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $report = new ReportController();
    $report->attachReports();
}