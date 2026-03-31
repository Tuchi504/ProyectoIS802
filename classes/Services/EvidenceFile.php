<?php
include_once __DIR__."/../Utils/S3Connection.php";
include_once __DIR__."/../Config/Configurations.php";
include_once __DIR__."/../Utils/GenerateNameFile.php";

/**
 * Servicio encargado de procesar archivos de evidencias.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/31
 */
class EvidenceFileService {
    
    private $s3;
    private $generateN;

    /**
     * Constructor que inicializa las dependencias necesarias
     * @version 1.0
     * @since 2026/03/31
     */
    public function __construct() {
        $this->s3 = new S3ConnectionService();
        $this->generateN = new GenerateNameFile();
    }

    /**
     * Procesa archivos provenientes del arreglo de $_FILES.
     * @version 1.0
     * @since 2026/03/31
     * @param array $files Arreglo $_FILES que contiene los archivos enviados.
     * @return array Lista de evidencias procesadas con datos necesarios para BD y subida a S3.
     */
    public function processFiles(array $files): array {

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
                throw new Exception("Extensión no permitida");
            }

            if (!ValidatorEvidence::isValidSize($fileData["size"])) {
                throw new Exception("Archivo demasiado grande");
            }

            $nameFileS3 = $this->generateN->generateName($fileName, $fileData["type"]);

            $evidencesArray[] = [
                "filePath" => $nameFileS3,
                "fileName" => $fileName,
                "fileMimeType" => $fileData["type"],
                "tmp_name" => $fileData["tmp_name"], 
                "category" => $category
            ];
        }

        return $evidencesArray;
    }

    /**
     * Sube múltiples archivos a S3 utilizando la información procesada.
     * @version 1.0
     * @since 2026/03/31
     * @param array $evidences Lista de evidencias procesadas.
     * @return bool Retorna true si todos los archivos fueron subidos correctamente, false en caso contrario.
     */
    public function uploadFiles(array $evidences): bool {

        foreach ($evidences as $file) {
            $result = $this->s3->uploadFile(
                $file["tmp_name"],
                $file["filePath"],
                $file["category"]
            );

            if (!$result) return false;
        }

        return true;
    }

    /**
     * Clasifica el archivo en categorías (imagen, video, etc.) según su extensión para aplicar validaciones específicas.
     * @version 1.0
     * @param string $filename Nombre completo del archivo.
     * @since 2026/03/02
     * @return string Categoría identificada o "vacio" si no coincide.
     */
    public function determineCategory(string $filename): string {
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        foreach (Configurations::FORMATS_EVIDENCE as $cat => $extensions) {
            if (in_array($ext, $extensions)) return $cat;
        }
        return "vacio";
    }
}