<?php

include_once __DIR__."/../Utils/S3Connection.php";
include_once __DIR__."/../Utils/GenerateNameFile.php";
include_once __DIR__."/../Repository/EvidenceDAO.php";
include_once __DIR__."/../Repository/ReportDAO.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/ValidatorEvidence.php";
include_once __DIR__."/../Config/Configurations.php";

class EvidenceProcces {
    private $s3;
    private $generateN;
    private $evidenceDAO;
    private $reporteDAO;

    public function __construct() {
        $this->s3 = new S3ConnectionService();
        $this->generateN = new GenerateNameFile();
        $this->evidenceDAO = new EvidenceDAO();
        $this->reporteDAO = new ReportDAO();
    }

    public function processEvidence(array $fileData,string $id): array {
       
        $nameOriginal = $fileData["name"];
        $tmpPath = $fileData["tmp_name"];
        $size = $fileData["size"];
        $type = $fileData["type"];
       
        $category = $this->determineCategory($nameOriginal); 
    
        if (!ValidatorEvidence::isCorrectExtension($nameOriginal, $category)) {
            return Response::errorMessage(false, "Extensión no permitida para la categoría:".$category);
        }

        if (!ValidatorEvidence::isValidSize($size)) {
            return Response::errorMessage(false, "El archivo de ($size bytes) excede el límite permitido de (".Configurations::MAX_FILE_SIZE." bytes)");
        }
        if (!ValidatorEvidence::isValidMimeType($tmpPath, $type)) {
            return Response::errorMessage(false, "El contenido real del archivo no coincide con su tipo.");
        }

        if ($category === 'image') {
            if (!ValidatorEvidence::isValidResolution($tmpPath)) {
                return Response::errorMessage(false, "La resolución de la imagen es demasiado baja.");
            }
        }

        $nameFileS3 = $this->generateN->generateName($nameOriginal, $type);
        $isUploaded = $this->s3->uploadFile($tmpPath, $nameFileS3, $category);
        
        if ($isUploaded) {
            return $this->evidenceDAO->saveEvidence($id,$nameFileS3, $type, $nameOriginal);
        }

        return Response::errorMessage(false, "Error crítico al subir archivo a AWS S3.");
    }

    /**
     * Método auxiliar para determinar la categoría basada en la extensión
     * o recibirla desde el cliente.
     */
    private function determineCategory(string $filename): string {
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        foreach (Configurations::FORMATS_EVIDENCE as $cat => $extensions) {
            if (in_array($ext, $extensions)) return $cat;
        }
        return "vacio";
    }

    public function deletEvidencia(string $id) : array {

        if(!is_numeric($id)){
            return Response::errorMessage(false,"Debe eviar un número como parametro");
        }
          $idInt = (int)$id;
        $result = $this->evidenceDAO->delete($idInt);

        if ($result["status"] === true) {
            return $this->s3->deleteEvidence($result["ids3"]);
        }

        return Response::errorMessage(false, $result["message"] ?? "Id inválido o no encontrado");
    }
    
}