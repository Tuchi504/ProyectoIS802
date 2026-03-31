<?php 

include_once __DIR__."/../Services/EvidenceProcces.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Controlador encargado de recibir y coordinar el procesamiento de evidencias individuales.
 * @author agblandin@unah.hn
 * @version 1.1
 * @since 2026/03/06
 */
class EvidenceController {

    private $evidenceService;

    /**
     * Constructor que inicializa el servicio de procesamiento de evidencias.
     * @version 1.0
     * @since 2026/03/06
     */
    public function __construct() {
        $this->evidenceService = new EvidenceProcces();
    }
    
    /**
     * Recibe y procesa archivos de evidencia vinculados a un reporte específico.
     * @version 1.0
     * @since 2026/03/06
     */
    public function saveEvidence() {
        
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                if(isset($_FILES['evidenceArchive'])) {
                    
                    $fileData = $_FILES['evidenceArchive'];
                    $result = $this->evidenceService->processEvidence($fileData);
                    echo json_encode($result);

                } else {
                    echo json_encode(Response::errorMessage(false,"No se recibieron evidencias"));
                }

            } catch (Throwable $e) {
                echo json_encode(Response::errorMessage(false,"Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }

    /**
     * Elimina una evidencia específica extrayendo su identificador de la URI.
     * @version 1.0
     * @since 2026/03/06
     */
    public function deleteEvidence() {
        header("Content-Type: application/json");

        try{
            if ($_SERVER["REQUEST_METHOD"] == "DELETE") {
                $result = $this->evidenceService->deletEvidences();
                echo json_encode($result);
            }
    
        }catch(Throwable $e){
            echo json_encode(Response::errorMessage(false,"Error"));
        }
    }
    
    /**
     * Elimina una evidencia específica extrayendo su identificador de la URI.
     * @version 1.0
     * @since 2026/03/06
     */
    public function discardEvidence() {
        header("Content-Type: application/json");

        try{
            if ($_SERVER["REQUEST_METHOD"] == "DELETE") {
                $uri = $_SERVER['REQUEST_URI']; 
                
                $parts = explode('/', trim($uri, '/'));
                
                $idEvidencia = end($parts);
                $result = $this->evidenceService->discardEvidence((string)$idEvidencia);
                echo json_encode($result);
            }
    
        }catch(Throwable $e){
            echo json_encode(Response::errorMessage(false,"Error".$e->getMessage()));
        }
    }
    /**
     * Elimina una evidencia específica extrayendo su identificador de la URI.
     * @version 1.0
     * @since 2026/03/06
     */
    public function discardEvidencesOfReport() {
        header("Content-Type: application/json");

        try{
            if ($_SERVER["REQUEST_METHOD"] == "POST") {
                $uri = $_SERVER['REQUEST_URI']; 
                
                $parts = explode('/', substr($uri,1));
                $idEvidencia = end($parts);

                $justification = $_POST["justification"] ?? "";

                $evidences = $_FILES["evidences"];

                $result = $this->evidenceService->discardEvidencesOfReport($idEvidencia,$justification,$evidences);
                echo json_encode($result,JSON_UNESCAPED_SLASHES);
            }
    
        }catch(Throwable $e){
            echo json_encode(Response::errorMessage(false,"Error".$e->getMessage()));
        }
    }
}