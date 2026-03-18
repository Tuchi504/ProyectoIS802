<?php 

include_once __DIR__."/../Services/ReportProcces.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Controlador encargado de recibir y coordinar el procesamiento de evidencias individuales.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/06git
 */
class ReportController {

    private $reportService;

    /**
     * Constructor que inicializa el servicio de procesamiento de evidencias.
     */
    public function __construct() {
        $this->reportService = new ReportProcces();
    }

    public function saveReport() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
            $userAgent = $_SERVER["HTTP_USER_AGENT"];
            $data = json_decode(file_get_contents("php://input"),true);
            echo json_encode( $this->reportService->saveReport($data,$userAgent));
            }catch(Throwable $e){
              echo json_encode( Response::errorMessage(false,$e->getMessage()));
            }
        }else{
           echo Response::errorMethod();
        }  
    }

    public function getReports() {
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                $page = $_GET["page"] ?? 1;
                $riskType = $_GET["riskType"] ?? null;
                $stateId = $_GET["stateId"] ?? null;
                $startDate = $_GET["startDate"] ?? null;
                $endDate = $_GET["endDate"] ?? null;
                $result = $this->reportService->getReports($page, $riskType,$stateId, $startDate, $endDate);

                echo json_encode($result, JSON_UNESCAPED_SLASHES);

            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Erro ".$e->getMessage()));
            }
        }
    }

    public function getRiskTypes() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                
                $result = $this->reportService->getRiskTypes();

                $response = [
                "status" => true,
                "data"   => $result
                ];

                echo json_encode($response);
            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }

    public function getStatesReport() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                $result = $this->reportService->getStatesReport();

                $response = [
                "status" => true,
                "data"   => $result
                ];

                echo json_encode($response);
            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }

}