<?php
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Repository/ReportDAO.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Utils/S3Connection.php";

class ReportProcces{
    private $reporteDAO;
    private $s3;

    public function __construct() {
        $this->reporteDAO = new ReportDAO();
        $this->s3 = new S3ConnectionService();
    }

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

        return $this->reporteDAO->saveReport($uuid,$description,$userAgent,$risk,$longuitude,$latitude);

    }

     public function getReports(string $page) : array {
        $limitReports = 10;
        $page = Validator::clearHTML($page);
        if(!Validator::isNumber($page)){
            return Response::errorMessage(false,"Número de pagina incorrecto");
        }
        $Page = (int)$page;
        $offset = ($page - 1) * $limitReports;

        $reports = $this->reporteDAO->getReports($limitReports,$offset);

        foreach ($reports as &$reporte) {

            foreach ($reporte['EVIDENCES'] as &$evidencia) {
                
                $result = $this->s3->getEvidence($evidencia['FILE_PATH'], '1 hour');
                if($result["status"]){
                    $evidencia['URL_S3'] = $result["url"];
                }
                unset($evidencia['FILE_PATH']);
            }
        }

    return $reports;
    }
    

}
