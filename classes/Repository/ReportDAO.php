<?php 

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Clase encargada del acceso a los datos relacionados con los reportes en el sistema RBD.
 * @author agblandin@unah.hn
 * @version 1.2
 * @since 2026/02/25
 */
class ReportDAO {

    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    /**
     * Registra un nuevo reporte en el sistema mediante un procedimiento almacenado.
     * @version 1.1
     * @param string $uuid Identificador único del reporte.
     * @param string $description Detalle del suceso.
     * @param string $userAgent Información del dispositivo de origen.
     * @param int $risk Nivel de riesgo asignado.
     * @param float $longitude Coordenada de longitud geográfica.
     * @param float $latitude Coordenada de latitud geográfica.
     * @since 2026/02/25
     * @return array Arreglo con el estado de la operación e ID del reporte generado.
     */
    public function saveReport(string $uuid, string $description, string $userAgent, string $risks,string $discarEvidnece, float $longitude, float $latitude) : array {
        $connection = null;
        $sp = "CALL SP_ADD_REPORT(?,?,?,?,?,?,?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$uuid, $description, $userAgent, $latitude,$longitude, $risks,$discarEvidnece]);
            
            if ($result && $row = $result->fetch_assoc()) {
                return [
                    "status" => true,
                    "idReport" => $row["id_report"]
                ];
            }

            return Response::errorMessage(false, "No se recibió respuesta del servidor");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    
    /**
     * Recupera reportes filtrados con soporte para paginación y carga de evidencias asociadas.
     * @version 1.2
     * @param int $limit Cantidad de registros a recuperar.
     * @param int $offset Punto de inicio para la paginación.
     * @param int $riskType Identificador del tipo de riesgo.
     * @param int $stateId Identificador del estado del reporte.
     * @param string $start Fecha inicial de búsqueda.
     * @param string $end Fecha final de búsqueda.
     * @since 2026/03/14
     * @return array Listado estructurado de reportes,
     */
    public function getReports(int $limit, int $offset, ?string $riskType,?int $stateId, ?string $start, ?string $end) : array {
        $connection = null;
        $sp = "CALL SP_GET_REPORTS_FILTERED(?,?,?,?,?,?)";
        $data = []; 
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$limit, $offset, $riskType,$stateId, $start, $end]);
            
            $data = [];
            $totalRecords = 0;
            foreach ($result as $row) {
                $totalRecords = (int)$row["TOTAL_RECORDS"];
                
                $data[] = [
                    "ID_REPORT"        => $row["ID_REPORT"],
                    "CREATED_AT"       => $row["CREATED_AT"],
                    "STATE_NAME"       => $row["STATE_NAME"],
                    "TOTAL_EVIDENCES"  => (int)$row["TOTAL_EVIDENCES"],
                    "RISK_TYPES_NAMES" => explode(",", $row["RISK_TYPE_NAMES"])
                ];
            }
           

            return ["status" => true,"total"  => $totalRecords,"data"   => array_values($data)];

        } catch (Throwable $e) {
            throw new Exception("Error en DAO: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close(); 
            }
        }
    }
    /**
     * Recupera la información de un reporte y sus evdencias 
     * @version 1.1
     * @param int $id id del reporte 
     * @since 2026/03/14
     * @return array Listado estructurado de reportes y sus evidencias.
     */
    public function getReportEvidence(int $id, ?int $idUser) : array {
        $connection = null;

        $sp = "CALL db_reporting.SP_GET_REPORT_DETAILS(?,?)";
        $report = []; 

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$id,$idUser]);
            
            foreach ($result as $row) {
                
                if (empty($report)) {
                    $report = [
                        "id"          => $row["ID_REPORT"],
                        "uuid"        => $row["UUID"],
                        "createdDate" => $row["CREATED_AT"],
                        "description" => $row["DESCRIPTION"],
                        "userAgent"   => $row["REPORTANT_USER_AGENT"],
                        "latitude"    => $row["REPORT_LAT"],
                        "longitude"   => $row["REPORT_LON"],
                        "reportState" => $row["STATE_NAME"],
                        "riskTypes"   => $row["RISK_TYPES"],
                        "lockedByUserId"   => $row["LOCKED_BY_REVISOR_ID"],
                        "lockedByUserName"   => $row["REVISOR_NAME"],
                        "lockedAt"   => $row["LOCKED_AT"],
                        "evidences"   => [] 
                    ];
                }

                if ($row["ID_REPORT_EVIDENCE"] !== null) {
                    $report["evidences"][] = [
                        "id"        => $row["ID_REPORT_EVIDENCE"],
                        "urlS3"     => $row["FILE_PATH"],
                        "mimeType"  => $row["MIME_TYPE"],
                        "state"     => $row["EVIDENCE_STATE"],
                        "latitude"  => $row["EVID_LAT"],
                        "longitude" => $row["EVID_LON"]
                    ];
                }
            }

            return $report;

        } catch (Throwable $e) {
            throw new Exception("Error al obtener reporte: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    /**
     * Obtiene el catálogo completo de tipos de riesgo desde la base de datos.
     * @version 1.0
     * @param void
     * @since 2026/03/14
     * @return array Listado de tipos de riesgo 
     */
    public function getRiskTypes() : array {
        $data = []; 
        $connection = null;
        $sp = "CALL db_reporting.SP_GET_RISK_TYPES()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->getIterator();

            foreach ($result as $row) {
                $data[] = [
                    "id"   => $row['ID_RISK_TYPE'],
                    "name" => $row['NAME']
                ];
            }
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){
                $connection->close();
            }
        }
        return $data;
    }

    /**
     * Obtiene el catálogo de estados disponibles para los reportes.
     * @version 1.0
     * @since 2026/03/14
     * @return array Listado de estados de reporte
     */
    public function getStatesReport() : array {
        $data = []; 
        $connection = null;
        $sp = "CALL db_reporting.SP_GET_REPORT_STATES()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->getIterator();

            foreach ($result as $row){
                $data[] = [
                    "id"   => $row['ID_REPORT_STATE'],
                    "name" => $row['NAME']
                ];
            }
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){
                $connection->close();
            }             
        }
        return $data;
    } 

    /**
     * Cuenta el total de reportes que coinciden con los filtros para el cálculo de paginación.
     * @version 1.2
     * @param int $riskType Identificador del tipo de riesgo.
     * @param int $stateId Identificador del estado del reporte.
     * @param string $start Fecha inicial de búsqueda.
     * @param string  $end Fecha final de búsqueda.
     * @since 2026/03/14
     * @return int Cantidad total de registros encontrados.
     */
    public function getNUmberPage(?string $riskType, ?int $stateId, ?string $start, ?string $end) : int {
        $connection = null;
        $sp = "CALL SP_COUNT_REPORTS_FILTERED(?,?,?,?)"; 
        
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$riskType, $stateId, $start, $end]);
            $row = $result->fetch_assoc();
            return  ($row["TOTAL"]>0) ? $row["TOTAL"] : 0;

        } catch (Throwable $e) {
            throw new Exception("Error en conteo DAO: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){ 
                $connection->close(); 
            }
        }
    }
    /**
     * Desbloquea un reporte
     * @version 1.2
     * @param int $idUser id del usuario 
     * @param int $idReport id del reporte
     * @return array mensaje de confirmació si se desbloqueo el reporye.
     */
    public function unlockReport(int $idReport,int $idUser) : array {
        $connection = null;
        $sp = "CALL db_reporting.SP_UNLOCKED_REPORT(?,?)"; 
        
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$idReport,$idUser]);
            if($connection->affected_rows > 0){
                return Response::errorMessage(true,"Reporte desbloqueado");
            }else{
                return Response::errorMessage(false,"Este usuario no puede desbloquear el reporte");
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false,$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){ 
                $connection->close(); 
            }
        }
    }
    /**
     * Realiza el descarte de una evidencia  llamando a un SP en la BD
     * @version 1.1
     * @param int $idReport Identificador único de la evidencia.
     * @param string $justification mensaje de justificación del porque se descarta
     * @param array $files Conjuto de evidencias para justificar el descarte del reporte
     * @since 2026/03/31
     * @return array Confirmación del descarte o mensaje de error.
     */
    public function discardEvidencesOfReport(int $idReport,int $idUser,string $justification,array $jsonEvidences) : array {
        $connection = null;
        $sp = "CALL db_reporting.SP_DISCARD_REPORT(?,?,?,?)";

        try {
            $connection = $this->con->getConnection();

            $connection->execute_query($sp, [$idReport,$idUser,$justification,json_encode($jsonEvidences)]);
            return Response::errorMessage(true, "Evidencia descartada correctamente");

        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    public function attachReports(array $idsReports,int $idCase) : array {
        $connection = null;
        $sp = "CALL db_reporting.SP_ATTACH_REPORTS_TO_CASE(?,?)";
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [(int)$idCase,json_encode($idsReports)]);
            return Response::errorMessage(true, "Reportes adjuntados correctamente");
        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
}