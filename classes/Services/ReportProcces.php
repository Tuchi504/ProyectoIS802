<?php
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Repository/ReportDAO.php";
class ReportProcces{

    public function saveReport(array $data,string $userAgent) : array {


        if (empty($data["uuid"])) {
        return Response::errorMessage(false, "El ID único es obligatorio");
    }
    
    if (empty($data["riskType"])) {
        return Response::errorMessage(false, "Debes seleccionar un tipo de riesgo");
    }

        $description = $data["riskDescription"] ;
        $description = Validator::clearHTML($description);
        $risk = (int)$data["riskType"];
        $location = $data["userLocation"];
        $longuitude = (float)$location["longitude"];
        $latitude = (float)$location["latitude"];

        $uuid = $data["uuid"];
        $date = date("Y-m-d H:i:s");
        $reporteDAO = new ReportDAO();
        return $reporteDAO->saveReport($uuid,$description,$userAgent,$risk,$longuitude,$latitude);

    }
}
