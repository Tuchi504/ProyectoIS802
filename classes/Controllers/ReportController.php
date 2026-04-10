<?php 

include_once __DIR__."/../Services/ReportProcces.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Controlador encargado de recibir y coordinar el procesamiento de reportes y evidencias.
 * * @author agblandin@unah.hn
 * @version 1.2
 * @since 2026/03/06
 */
class ReportController {

    private $reportService;

    /**
     * Constructor que inicializa el servicio de procesamiento de reportes.
     * @version 1.0
     * @param void
     * @since 2026/03/06
     */
    public function __construct() {
        $this->reportService = new ReportProcces();
    }

    /**
     * Procesa y almacena un nuevo reporte capturando la información del cliente.
     * @version 1.0
     * @since 2026/03/06
     */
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

    /**
     * Obtiene el listado paginado de reportes con filtros opcionales de riesgo, estado y fechas.
     * @version 1.0
     * @since 2026/03/15
     */
    public function getReports() {
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                $page = $_GET["page"] ?? 1;
                $riskType = $_GET["riskTypes"] ?? null;
                $stateId = $_GET["stateId"] ?? null;
                $startDate = $_GET["startDate"] ?? null;
                $endDate = $_GET["endDate"] ?? null;
                if($riskType){
                    $riskType = implode(",",$riskType);
                }
                $result = $this->reportService->getReports($page, $riskType,$stateId, $startDate, $endDate);

                echo json_encode($result, JSON_UNESCAPED_SLASHES);

            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        }
    }

    /**
     * Obtiene la información de un reporte y sus evidencias asociadas.
     * @version 1.0
     * @since 2026/03/15
     */
    public function getReportEvidence(bool $block) {
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                $idReport = $_GET["idReport"];
                $result = $this->reportService->getReportEvidence($idReport,$block);

                echo json_encode($result, JSON_UNESCAPED_SLASHES);

            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Erro ".$e->getMessage()));
            }
        }
    }

    /**
     * Recupera el catálogo de tipos de riesgo disponibles en el sistema.
     * @version 1.0
     * @since 2026/03/15
     */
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

    /**
     * Obtiene los diferentes estados posibles en los que se puede encontrar un reporte.
     * @version 1.0
     * @since 2026/03/15
     */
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

    /**
     * Desbloquea un reporte cuando un revisor deja de revisarlo
     * @version 1.0
     * @since 2026/03/30
     */
    public function unlockReport() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                $uri = $_SERVER["REQUEST_URI"] ?? "";
                $params = explode("/",substr($uri,1));
                $idReport = (string) end($params);
                $result = $this->reportService->unlockReport($idReport);

                echo json_encode($result);
            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }
    /**
     * Descarta un reporte 
     * @version 1.0
     * @since 2026/03/30
     */
    public function discardReport() {
        header("Content-Type: application/json");

        try{
            if ($_SERVER["REQUEST_METHOD"] == "POST") {
                $uri = $_SERVER['REQUEST_URI']; 
                
                $parts = explode('/', substr($uri,1));
                $idEvidencia = end($parts);

                $justification = $_POST["justification"] ?? "";

                $evidences = $_FILES["evidences"];

                $result = $this->reportService->discardEvidencesOfReport($idEvidencia,$justification,$evidences);
                echo json_encode($result,JSON_UNESCAPED_SLASHES);
            }
    
        }catch(Throwable $e){
            echo json_encode(Response::errorMessage(false,"Error".$e->getMessage()));
        }
    }

    public function attachReports() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                $data = json_decode(file_get_contents("php://input"),true);
                $result = $this->reportService->attachReports($data);
                echo json_encode($result);
            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }
}