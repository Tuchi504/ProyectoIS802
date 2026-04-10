<?php 
require_once __DIR__."/../../../../classes/Controllers/DashboardController.php";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $dashboard = new DashboardController();
    $period = $_GET['period'] ?? null;
    $startDate = $_GET['startDate'] ?? null;
    $endDate = $_GET['endDate'] ?? null;

    if($period === 'MONTH'){
        $dataMonth = $dashboard->getDataMonth();
        echo json_encode($dataMonth);
    }else if($period ==='SEMESTER'){
        $dataMonth = $dashboard->getDataSemester();
        echo json_encode($dataMonth);
    }else if($period==='YEAR'){
        $dataMonth = $dashboard->getDataMonth();
        echo json_encode($dataMonth);
    }else if($endDate!==null && $startDate!==null){
        $dataFilter = $dashboard->getDataFilter($startDate,$endDate);
        echo json_encode($dataFilter);
    }else {
        $reports = $dashboard->getReports();
        $cases   = $dashboard->getCases();
        echo json_encode([
            "status" => true,
            "data"   => [
                "reports" => $reports['data'],
                "cases"   => $cases['data']
            ]
        ]);
    }
}