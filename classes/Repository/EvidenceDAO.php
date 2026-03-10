<?php 
include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";

class EvidenceDAO {
    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    public function saveEvidence(string $id,string $s3Key, string $mimeType, string $name) : array {
       
        $connection = $this->con->getConnection();
        $sp = "CALL SP_ADD_EVIDENCE_REPORT(?,?, ?, ?)"; 
        
        try {
            $stmt = $connection->prepare($sp);
            $stmt->bind_param("ssss", $s3Key,$name, $mimeType,$id);
            $stmt->execute();
            
            $result = $stmt->get_result();
            $row = $result->fetch_assoc();

            if (isset($row["id_report_evidence"])) {
                 $this->con->closeConnection();
                return [
                    "status" => true,
                    "message" => "Evidencia guardada correctamente",
                    "idEvidencia" => $row["id_report_evidence"]
                ];
            } else {
                return  Response::errorMessage(false,"No se pudo obtner el ID");
            }
        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error".$e->getMessage());
        }finally{
            $this->con->closeConnection();
        }
    }

   public function delete(int $id) : array {
    $connection = $this->con->getConnection();
    $sp = "CALL SP_DELETE_EVIDENCE(?)";

    try {
        $stmt = $connection->prepare($sp);
        $stmt->bind_param("i", $id);
        $stmt->execute();

        $result = $stmt->get_result();
        
        $row = $result->fetch_assoc();

        if ($row && isset($row["FILE_PATH"])) {
            return [
                "status" => true,
                "ids3" => $row["FILE_PATH"] 
            ];
        }

        return Response::errorMessage(false, "No se encontró la evidencia con ID".$id);

    } catch (Throwable $e) {
        return Response::errorMessage(false, "Error en BD:".$e->getMessage());
    }finally{
        $this->con->closeConnection();
    }
}
}