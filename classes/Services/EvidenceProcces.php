<?php

use LDAP\Result;

include_once __DIR__."/../Utils/S3Connection.php";
include_once __DIR__."/../Utils/GenerateNameFile.php";
include_once __DIR__."/../Repository/EvidenceDAO.php";
include_once __DIR__."/../Repository/ReportDAO.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/ValidatorEvidence.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Config/Configurations.php";

/**
 * Clase de servicio encargada de la lógica de negocio para el procesamiento, validación y gestión de evidencias en S3 y BD.
 * @author agblandin@unah.hn
 * @version 1.3
 * @since 2026/03/01
 */
class EvidenceProcces {
    private $s3;
    private $generateN;
    private $evidenceDAO;
    private $reporteDAO;

    /**
     * Constructor que inicializa los servicios de S3, generación de nombres y repositorios de datos.
     * @version 1.0
     * @since 2026/03/01
     */
    public function __construct() {
        $this->s3 = new S3ConnectionService();
        $this->generateN = new GenerateNameFile();
        $this->evidenceDAO = new EvidenceDAO();
        $this->reporteDAO = new ReportDAO();
    }

    /**
     * Ejecuta el flujo de validación técnica y subida de archivos a AWS S3 antes de registrar la referencia en BD.
     * @version 1.1
     * @param array $fileData Datos del archivo provenientes de $_FILES.
     * @param string $id Identificador del reporte asociado.
     * @since 2026/03/01
     * @return array Resultado del proceso de validación y almacenamiento.
     */
    public function processEvidence(array $fileData): array {
       
        $nameOriginal = $fileData["name"];
        $tmpPath = $fileData["tmp_name"];
        $size = $fileData["size"];
        $type = $fileData["type"];
        $id = $_POST["reportUUID"];
        $location = $_POST["userLocation"];
        $location = json_decode($location, true);
        $longuitude = (float)$location["longitude"];
        $latitude = (float)$location["latitude"];
       
        $category = $this->determineCategory($nameOriginal); 
    
        if (!ValidatorEvidence::isCorrectExtension($nameOriginal, $category)) {
            return Response::errorMessage(false, "Extensión no permitida para la categoría:".$category);
        }

        if (!ValidatorEvidence::isValidSize($size)) {
            return Response::errorMessage(false, "El archivo de ($size bytes) excede el límite permitido de (".Configurations::MAX_FILE_SIZE." bytes)");
        }
        /*if (!ValidatorEvidence::isValidMimeType($tmpPath, $type)) {
            return Response::errorMessage(false, "El contenido real del archivo no coincide con su tipo.");
        }*/

        if ($category === 'image') {
            if (!ValidatorEvidence::isValidResolution($tmpPath)) {
                return Response::errorMessage(false, "La resolución de la imagen es demasiado baja.");
            }
        }

        $nameFileS3 = $this->generateN->generateName($nameOriginal, $type);
        $isUploaded = $this->s3->uploadFile($tmpPath, $nameFileS3, $category);
        
        if ($isUploaded) {
            return $this->evidenceDAO->saveEvidence($id,$nameFileS3, $type, $nameOriginal,$latitude,$longuitude);
        }

        return Response::errorMessage(false, "Error crítico al subir archivo a AWS S3.");
    }

    /**
     * Clasifica el archivo en categorías (imagen, video, etc.) según su extensión para aplicar validaciones específicas.
     * @version 1.0
     * @param string $filename Nombre completo del archivo.
     * @since 2026/03/02
     * @return string Categoría identificada o "vacio" si no coincide.
     */
    private function determineCategory(string $filename): string {
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        foreach (Configurations::FORMATS_EVIDENCE as $cat => $extensions) {
            if (in_array($ext, $extensions)) return $cat;
        }
        return "vacio";
    }

    /**
     * Gestiona la eliminación de una evidencia tanto en el registro de base de datos como en el almacenamiento de S3.
     * @version 1.0
     * @param string $id Identificador único de la evidencia.
     * @since 2026/03/01
     * @return array Confirmación de eliminación o mensaje de error.
     */
    public function deletEvidences() : array {
        $result = $this->evidenceDAO->delete();

        if ($result["status"] === true) {
            return $this->s3->deleteEvidence($result["paths"]);
        }

        return Response::errorMessage(false, "Id inválido o no encontrado");
    }
    
    /**
     * Gestiona la eliminación de una evidencia tanto en el registro de base de datos como en el almacenamiento de S3.
     * @version 1.0
     * @param string $id Identificador único de la evidencia.
     * @since 2026/03/01
     * @return array Confirmación de eliminación o mensaje de error.
     */
    public function discardEvidence(string $id) : array {

        if(!Validator::isNumber($id)){
            return Response::errorMessage(false,"Debe eviar un número como parametro");
        }
        $idInt = (int)$id;
        $result = $this->evidenceDAO->discardEvidence($idInt);

        return $result;
    }
    
    public function discardEvidencesOfReport(int $idEvidence, string $justification, array $files) {

    try {

        if (!isset($files) || empty($files['name'][0])) {
            return Response::errorMessage(false, "No se recibieron archivos");
        }

        $evidencesArray = [];

            foreach ($files['name'] as $index => $fileName) {

                $fileData = [
                    "name" => $fileName,
                    "tmp_name" => $files['tmp_name'][$index],
                    "type" => $files['type'][$index],
                    "size" => $files['size'][$index]
                ];

                $category = $this->determineCategory($fileName);

                if (!ValidatorEvidence::isCorrectExtension($fileName, $category)) {
                    return Response::errorMessage(false, "Extensión no permitida");
                }

                if (!ValidatorEvidence::isValidSize($fileData["size"])) {
                    return Response::errorMessage(false, "Archivo demasiado grande");
                }

                $nameFileS3 = $this->generateN->generateName($fileName, $fileData["type"]);

                $evidencesArray[] = ["filePath" => $nameFileS3, "fileName" => $fileName,"fileMimeType" => $fileData["type"]];
            }

            session_start();
            $idUser = $_SESSION['ID_USER'];

            $result = $this->evidenceDAO->discardEvidencesOfReport($idEvidence,$idUser,$justification,$evidencesArray);

            if($result["status"]){
                $isUploaded = $this->s3->uploadFile($fileData["tmp_name"],$nameFileS3,$category);
                if (!$isUploaded) {
                    return Response::errorMessage(false, "Error al subir a S3");
                }
            }
            return $result;
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }
    
}