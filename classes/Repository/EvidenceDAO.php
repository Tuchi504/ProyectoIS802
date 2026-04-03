<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Clase encargada del acceso a los datos de las evidencias  de los reportes.
 * @version 1.2
 * @since 2026/02/25
 * @date 2026/03/14
 */
class EvidenceDAO {

    private $con;

    /**
     * Constructor de la clase que inicializa el objeto de conexión.
     * @version 1.0
     * @since 2026/02/25
     */
    public function __construct() {
        $this->con = new ConnectionBD();
    }

    /**
     * Registra una nueva evidencia asociada a un reporte en la base de datos.
     * @version 1.2
     * @since 2026/02/25
     * @param string $id Identificador del reporte relacionado.
     * @param string $s3Key Ruta o llave del archivo almacenado en S3.
     * @param string $mimeType Tipo de contenido del archivo.
     * @param string $name Nombre original del archivo.
     * @return array Arreglo con el estado de la operación e ID de la evidencia generada.
     */
    public function saveEvidence(string $id, string $s3Key, string $mimeType, string $name,float $latitude,float $longuitude) : array {
        $connection = null;
        $sp = "CALL SP_ADD_EVIDENCE_REPORT(?,?,?,?,?,?)"; 
        
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$s3Key, $name, $mimeType, $id,$latitude,$longuitude]);
            
            if ($result && $row = $result->fetch_assoc()) {
                return [
                    "status" => true,
                    "evidenceId" => $row["id_report_evidence"]
                ];
            }

            return Response::errorMessage(false, "No se pudo obtener el ID de la evidencia");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en el servidor: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    
    /**
     * Elimina el registro de una evidencia y retorna la ruta para su eliminación en S3.
     * @author agblandin@unah.hn
     * @version 1.1
     * @since 2026/03/02
     * @param int $id Identificador único de la evidencia.
     * @return array Arreglo con el estado y la ruta del archivo para su gestión externa.
     */
    public function delete() : array {
        $connection = null;
        $sp = "CALL db_reporting.SP_GET_AND_DELETE_DISCARDED_EVIDENCES()";
        $data = [];
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);
            
            if ($result) {
                foreach ($result as $row) {
                    $data[] = $row["FILE_PATH"]; 
                }
            }
                
            return ["status" => true,"paths" => $data];
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Elimina el registro de una evidencia y retorna la ruta para su eliminación en S3.
     * @author agblandin@unah.hn
     * @version 1.1
     * @since 2026/03/02
     * @param int $id Identificador único de la evidencia.
     * @return array Arreglo con el estado y la ruta del archivo para su gestión externa.
     */
    public function discardEvidence(int $id) : array {
        $connection = null;
        $sp = "CALL db_reporting.SP_DISCARD_EVIDENCE(?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);
            
            if ($result->num_rows == 0) {
                return Response::errorMessage(true,"Evidencia descartada");
            }

            return Response::errorMessage(false, "No se encontró la evidencia con ID: ".$id);

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
    /**
     * Realiza el descarte de una evidencia  llamando a un SP en la BD
     * @version 1.1
     * @param int $idEvidence Identificador único de la evidencia.
     * @param string $justification mensaje de justificación del porque se descarta
     * @param array $files Conjuto de evidencias para justificar el descarte de la evidencia
     * @since 2026/03/31
     * @return array Confirmación del descarte o mensaje de error.
     */
    public function discardEvidencesOfReport(int $idEvidence,int $idUser,string $justification,array $jsonEvidences) : array {
        $connection = null;
        $sp = "CALL db_reporting.SP_DISCARD_EVIDENCE(?,?,?,?)";

        try {
            $connection = $this->con->getConnection();

            $connection->execute_query($sp, [$idEvidence,$idUser,$justification,json_encode($jsonEvidences)]);
            return Response::errorMessage(true, "Evidencia descartada correctamente");

        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
}