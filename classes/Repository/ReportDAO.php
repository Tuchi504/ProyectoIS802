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
     * @version 1.0
     * @param int $limit Cantidad de registros a recuperar.
     * @param int $offset Punto de inicio para la paginación.
     * @param int $riskType Identificador del tipo de riesgo.
     * @param int $stateId Identificador del estado del reporte.
     * @param string $start Fecha inicial de búsqueda.
     * @param string $end Fecha final de búsqueda.
     * @since 2026/03/14
     * @return array Listado estructurado de reportes y sus evidencias.
     */
    public function getReports(int $limit, int $offset, ?int $riskType,?int $stateId, ?string $start, ?string $end) : array {
        $connection = null;
        $sp = "CALL SP_GET_REPORTS_FILTERED(?,?,?,?,?,?)";
        $data = []; 

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$limit, $offset, $riskType,$stateId, $start, $end]);
            
            foreach ($result as $row) {
                $id = $row["ID_REPORT"];
                if (!isset($data[$id])) {
                    $data[$id] = [
                        "ID_REPORT"   => $row["ID_REPORT"],
                        "DESCRIPTION" => $row["DESCRIPTION"],
                        "CREATED_AT"  => $row["CREATED_AT"],
                        "STATE_NAME"  => $row["STATE_NAME"],
                        "LATITUDE"  => $row["LATITUDE"],
                        "LONGITUDE"  => $row["LONGITUDE"],   
                        "USER_AGENT"  => $row["REPORTANT_USER_AGENT"],      
                        "RISK_TYPE_NAME"  => $row["RISK_TYPE_NAME"],   
                        "EVIDENCES"   => [] 
                ];
                }
                if ($row["ID_REPORT_EVIDENCE"] !== null) {
                    $data[$id]["EVIDENCES"][] = [
                        "ID_EVIDENCE" => $row["ID_REPORT_EVIDENCE"],
                        "FILE_PATH"   => $row["FILE_PATH"],
                        "MIME_TYPE"   => $row["MIME_TYPE"]
                    ];
                }
            }
            return array_values($data);
        } catch (Throwable $e) {
            throw new Exception("Error en DAO: ".$e->getMessage());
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
     * @version 1.1
     * @param int $riskType Identificador del tipo de riesgo.
     * @param int $stateId Identificador del estado del reporte.
     * @param string $start Fecha inicial de búsqueda.
     * @param string  $end Fecha final de búsqueda.
     * @since 2026/03/14
     * @return int Cantidad total de registros encontrados.
     */
    public function getNUmberPage(?int $riskType,?int $stateId, ?string $start, ?string $end) : int {
        $sp = "CALL db_reporting.SP_COUNT_REPORTS_FILTERED(?, ?, ?, ?)";
        $connection = null;
        try {

            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$riskType, $stateId, $start, $end]);
            $row = $result->fetch_assoc();
            return (int)$row['TOTAL'];

        }catch(Throwable $e) {
            return 0; 
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
}