<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Clase encargada del acceso a los datos relacionados con los reportes.
 * @version 1.1
 * @since 2026/02/25
 * @date 2026/03/14
 */
class ReportDAO {

    private $con;

    /**
     * Constructor de la clase que inicializa el objeto de conexión.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/25
     */
    public function __construct() {
        $this->con = new ConnectionBD();
    }

    /**
     * Registra un nuevo reporte en el sistema mediante un procedimiento almacenado.
     * @author agblandin@unah.hn
     * @version 1.1
     * @since 2026/02/25
     * @param string $uuid Identificador único del reporte.
     * @param string $description Detalle del suceso.
     * @param string $userAgent Información del dispositivo de origen.
     * @param int $risk Nivel de riesgo asignado.
     * @param float $longitude Coordenada de longitud geográfica.
     * @param float $latitude Coordenada de latitud geográfica.
     * @return array Arreglo con el estado de la operación e ID del reporte generado.
     */
    public function saveReport(string $uuid, string $description, string $userAgent, int $risk, float $longitude, float $latitude) : array {
        $connection = null;
        $sp = "CALL SP_ADD_REPORT(?,?,?,?,?,?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$uuid, $description, $userAgent, $longitude, $latitude, $risk]);
            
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
                        "STATE_NAME"  => $row["STATE_NAME"],   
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