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
            $page = $_GET["page"] ?? "1";

            echo json_encode( $this->reportService->getReports($page),JSON_UNESCAPED_SLASHES);

            }catch(Throwable $e){
              echo json_encode( Response::errorMessage(false,$e->getMessage()));
            }
        }else{
           echo Response::errorMethod();
        }  
    }

    

    
}