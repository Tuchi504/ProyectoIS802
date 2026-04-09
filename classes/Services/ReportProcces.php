<?php
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Repository/ReportDAO.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Utils/S3Connection.php";
include_once __DIR__."/../Config/Configurations.php";
include_once __DIR__."/../Utils/GenerateNameFile.php";
include_once __DIR__."/EvidenceFile.php";

/**
 * Clase de servicio que gestiona la lógica de negocio para la creación, consulta y filtrado de reportes anónimos.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/02
 */
class ReportProcces{
    private $reporteDAO;
    private $s3;
    private $generateN;
    private $evidenceFileService;

    /**
     * Constructor que inicializa el acceso a datos de reportes y el servicio de conexión con S3.
     * @version 1.0
     * @since 2026/03/02
     */
    public function __construct() {
        $this->reporteDAO = new ReportDAO();
        $this->s3 = new S3ConnectionService();
        $this->generateN = new GenerateNameFile();
        $this->evidenceFileService = new EvidenceFileService();

    }

    /**
     * Valida y procesa los datos de un nuevo reporte para su almacenamiento persistente.
     * @version 1.4
     * @param array $data Conjunto de datos del reporte (UUID, descripción, ubicación, riesgo).
     * @param string $userAgent Información del navegador o dispositivo del informante.
     * @since 2026/03/02
     * @return array Respuesta con el estado de la creación y el ID generado.
     */
    public function saveReport(array $data,string $userAgent) : array {

        if (empty($data["uuid"])) {
        return Response::errorMessage(false, "El ID único es obligatorio");
    }
    
    if (empty($data["riskTypes"])) {
        return Response::errorMessage(false, "Debes seleccionar un tipo de riesgo");
    }

        $description = $data["riskDescription"] ;
        $description = Validator::clearHTML($description);
        $risks = $data["riskTypes"];
        $location = $data["userLocation"];
        $longuitude = (float)$location["longitude"];
        $latitude = (float)$location["latitude"];
        $uuid = $data["uuid"];
        $date = date("Y-m-d H:i:s");
        $discardedEvidences = $data["discardedEvidencesIds"] ?? [];

        foreach($risks as $risk){
           
            if (!Validator::isNumber((string)$risk)) {
                return Response::errorMessage(false,"Id de riesgo incorrecto");
            }
        }

        foreach($discardedEvidences as $id){
           
            if (!Validator::isNumber((string)$id)) {
                return Response::errorMessage(false,"Id de evidencia descartada incorrecta ");
            }
        }
        $risks = implode(",",$risks);
        $discardedEvidences = implode(",",$discardedEvidences);
        return $this->reporteDAO->saveReport($uuid,$description,$userAgent,$risks,$discardedEvidences,$longuitude,$latitude);
    }

    /**
     * Recupera un listado de reportes paginado y filtrado, integrando URLs temporales de S3 para las evidencias.
     * @version 1.0
     * @param int $page Número de la página a consultar.ueda.
     * @since 2026/03/21
     * @return array Datos de los reportes y  evidencias con URLs firmadas
     */
     public function getReportEvidence(string $id,bool $block) : array {

        $page = Validator::clearHTML($id);
        if(!Validator::isNumber($id)){
            return Response::errorMessage(false,"Número de pagina incorrecto");
        }
        $id = (int)$id;
        if (session_status() === PHP_SESSION_NONE) { 
            session_start(); 
        }
        if($block){
            $idUser = (int)$_SESSION["ID_USER"];
        }else{
            $idUser = null;
        }
        $report= $this->reporteDAO->getReportEvidence($id,$idUser);
        foreach ($report['evidences'] as &$evidencia) {
            
            if (!empty($evidencia["urlS3"])) {
                $evidencia["url"] = $this->getUrl($evidencia["urlS3"]);
            }
            
            unset($evidencia["urlS3"]);
        }
        return ["status"=>true,"data"=>$report];
    }
    /*
     * Recupera un listado de reportes paginado y filtrado, integrando URLs temporales de S3 para las evidencias.
     * @version 1.0
     * @param int $page Número de la página a consultar.
     * @param int $riskType Filtro por tipo de riesgo.
     * @param int $stateId Filtro por estado del reporte.
     * @param string $start Fecha de inicio para el rango de búsqueda.
     * @param string $end Fecha de fin para el rango de búsqueda.
     * @since 2026/03/02
     * @return array Datos de los reportes, evidencias con URLs firmadas y metadatos de paginación.
     */
     public function getReports(int $page,?string $riskType,?int $stateId, ?string $start , ?string $end) : array {
        $limitReports = Configurations::ITEMS_PER_PAGE;
        $page = Validator::clearHTML($page);
        if(!Validator::isNumber($page)){
            return Response::errorMessage(false,"Número de pagina incorrecto");
        }
        if($page < 1){
            $page = 1;
        }
        $page = (int)$page;
        $offset = ($page - 1) * $limitReports;

        $reports = $this->reporteDAO->getReports($limitReports,$offset,$riskType,$stateId, $start, $end);
        $totalResults = $reports["total"];
        $numPages = ceil($totalResults/$limitReports);
        unset($reports["TOTAL"]);
        
        return ["status"=>true,"numPages"=>$numPages,"data"=>$reports["data"]];
    }
    
    /**
     * Obtiene el listado de tipos de riesgo configurados.
     * @version 1.0
     * @since 2026/03/02
     * @return array Catálogo de tipos de riesgo.
     */
    public function getRiskTypes() : array {
        return $this->reporteDAO->getRiskTypes();
    }  

    /**
     * Obtiene el listado de los estados posibles para la gestión de reportes.
     * @version 1.0
     * @since 2026/03/05
     * @return array Catálogo de estados de reporte.
     */
    public function getStatesReport() : array {
        return $this->reporteDAO->getStatesReport();
    }

    public function getUrl(string $path) : string {
        $token = base64_encode($path);
        return "/reports/ViewEvidence.php?file=".urlencode($token);
        
    }
    

    /**
     * Desbloquea un reporte cuado un revisor deja de revisarlo
     * @version 1.0
     * @since 2026/03/30
     * @return array contiene un estado y mensaje si se realizon con éxito o no.
     */
    public function unlockReport(string $idReport) : array {
        
        if (session_status() === PHP_SESSION_NONE) { 
            session_start(); 
        }
        $idUser = (int)$_SESSION["ID_USER"];

        return $this->reporteDAO->unlockReport((int)$idReport,$idUser);
    }

    /**
     * Gestiona el descarte de un reporte
     * @version 1.1
     * @param int $idEvidence Identificador único de la reporte.
     * @param string $justification mensaje de justificación del porque se descarta
     * @param array $files Conjuto de evidencias para justificar el descarte
     * @since 2026/03/31
     * @return array Confirmación del descarte o mensaje de error.
     */
    public function discardEvidencesOfReport(int $idEvidence, string $justification, array $files) {

        try {
            if (!isset($files) || empty($files['name'][0])) {
                return Response::errorMessage(false, "No se recibieron archivos");
            }

            $processedFiles = $this->evidenceFileService->processFiles($files);
            $evidencesForDB = [];

            foreach ($processedFiles as $file) {
                $evidencesForDB[] = [
                    "filePath" => $file["filePath"],
                    "fileName" => $file["fileName"],
                    "fileMimeType" => $file["fileMimeType"]
                ];
            }

            session_start();
            $idUser = $_SESSION['ID_USER'];

            $result = $this->reporteDAO->discardEvidencesOfReport($idEvidence,$idUser,$justification,$evidencesForDB);

            if ($result["status"]) {

                $uploaded = $this->evidenceFileService->uploadFiles($processedFiles);

                if (!$uploaded) {
                    return Response::errorMessage(false, "Error al subir archivos a S3");
                }
            }
            return $result;

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    public function attachReports(array $data) : array {

        $idsReports = $data["idsReports"];
        $idCase = $data["idCase"];

        $result = $this->reporteDAO->attachReports($idsReports,$idCase);

        return $result;
    }
}