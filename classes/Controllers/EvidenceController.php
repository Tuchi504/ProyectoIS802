<?php 

include_once __DIR__."/../Services/EvidenceProcces.php";

/**
 * Controlador encargado de recibir y coordinar el procesamiento de evidencias individuales.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/06
 */
class EvidenceController {

    private $evidenceService;

    /**
     * Constructor que inicializa el servicio de procesamiento de evidencias.
     */
    public function __construct() {
        // Este servicio coordinará al validador, generador de nombres y S3
        $this->evidenceService = new EvidenceProcces();
    }

    public function saveEvidence() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                if(isset($_FILES['evidence'])) {
                    
                    $fileData = $_FILES['evidence'];

                    $result = $this->evidenceService->processEvidence($fileData);
                    
                    echo json_encode($result);

                } else {
                    echo json_encode([
                        "status" => false, 
                        "message" => "No se recibió ninguna evidencia"
                    ]);
                }

            } catch (Throwable $e) {
                echo json_encode([
                    "status" => false, 
                    "message" => "Error  "
                    ]);
            }
        } else {
            echo json_encode([
                "status" => false, 
                "message" => "Método no permitido"
            ]);
        }
    }
}