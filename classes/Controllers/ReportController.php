<?php 

include_once __DIR__."/../Services/ReportProcces.php";

/**
 * Controlador encargado de recibir y coordinar el procesamiento de evidencias individuales.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/06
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
            $this->reportService->saveReport($data,$userAgent);
            }catch(Throwable $e){

            }
        }else{
           echo Response::errorMethod();
        }  
    }

    
}