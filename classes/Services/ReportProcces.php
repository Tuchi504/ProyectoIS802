<?php
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Repository/ReportDAO.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Utils/S3Connection.php";

/**
 * Clase de servicio que gestiona la lógica de negocio para la creación, consulta y filtrado de reportes anónimos.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/02
 */
class ReportProcces{
    private $reporteDAO;
    private $s3;

    /**
     * Constructor que inicializa el acceso a datos de reportes y el servicio de conexión con S3.
     * @version 1.0
     * @since 2026/03/02
     */
    public function __construct() {
        $this->reporteDAO = new ReportDAO();
        $this->s3 = new S3ConnectionService();
    }

    /**
     * Valida y procesa los datos de un nuevo reporte para su almacenamiento persistente.
     * @version 1.3
     * @param array $data Conjunto de datos del reporte (UUID, descripción, ubicación, riesgo).
     * @param string $userAgent Información del navegador o dispositivo del informante.
     * @since 2026/03/02
     * @return array Respuesta con el estado de la creación y el ID generado.
     */
    public function saveReport(array $data,string $userAgent) : array {

        if (empty($data["uuid"])) {
        return Response::errorMessage(false, "El ID único es obligatorio");
    }
    
    if (empty($data["riskType"])) {
        return Response::errorMessage(false, "Debes seleccionar un tipo de riesgo");
    }

        $description = $data["riskDescription"] ;
        $description = Validator::clearHTML($description);
        $risk = (int)$data["riskType"];
        $location = $data["userLocation"];
        $longuitude = (float)$location["longitude"];
        $latitude = (float)$location["latitude"];
        $uuid = $data["uuid"];
        $date = date("Y-m-d H:i:s");

        return $this->reporteDAO->saveReport($uuid,$description,$userAgent,$risk,$longuitude,$latitude);
    }

    /**
     * Recupera un listado de reportes paginado y filtrado, integrando URLs temporales de S3 para las evidencias.
     * @version 1.0
     * @param int $page Número de la página a consultar.ueda.
     * @since 2026/03/21
     * @return array Datos de los reportes y  evidencias con URLs firmadas
     */
     public function getReportEvidence(string $id) : array {

        $page = Validator::clearHTML($id);
        if(!Validator::isNumber($id)){
            return Response::errorMessage(false,"Número de pagina incorrecto");
        }
        $id = (int)$id;
        $report= $this->reporteDAO->getReportEvidence($id);
        foreach ($report['evidences'] as &$evidencia) {
            
            if (!empty($evidencia["urlS3"])) {
                $result = $this->s3->getEvidence($evidencia["urlS3"], '1 hour');
                
                if($result["status"]){
                    $evidencia["url"] = $result["url"];
                }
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
        $limitReports = 10;
        $page = Validator::clearHTML($page);
        if(!Validator::isNumber($page)){
            return Response::errorMessage(false,"Número de pagina incorrecto");
        }
        $Page = (int)$page;
        $offset = ($Page - 1) * $limitReports;

        $reports = $this->reporteDAO->getReports($limitReports,$offset,$riskType,$stateId, $start, $end);

        foreach ($reports as &$reporte) {

            foreach ($reporte['EVIDENCES'] as &$evidencia) {
                
                $result = $this->s3->getEvidence($evidencia['FILE_PATH'], '1 hour');
                if($result["status"]){
                    $evidencia['URL_S3'] = $result["url"];
                }
                unset($evidencia['FILE_PATH']);
            }
        }
        $totalResults = $this->reporteDAO->getNUmberPage($riskType,$stateId,$start,$end);
        $numPages = ceil($totalResults/$limitReports);
        
        return ["status"=>true,"numPages"=>$numPages,"data"=>$reports];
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

}