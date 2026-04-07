<?php 
require_once __DIR__."/../../../../classes/Controllers/DashboardController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $dashboard = new DashboardController();

    $reports = $dashboard->getReports();
    $cases = $dashboard->getCases();

    echo json_encode([
        "status" => true,
        "data" => [
            "reports" => $reports['data'],
            "cases" => $cases['data']
        ]
    ]);
 
    /*$data = array(
        $value1 => "",
        $value2 => "",
        $value3 => "",
    );
    return $data;*/
}