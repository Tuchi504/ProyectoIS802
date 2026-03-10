<?php 
class ReportDAO{
    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    public function saveReport(string $uuid, string $createdAt, string $description, string $userAgent, string $location, int $risk) : array {
    $connection = $this->con->getConnection();
    
    $sp = "CALL SP_SAVE_REPORT(?,?,?,?,?,?,?)";

    try {
        $stmt = $connection->prepare($sp);
        
        $idState = 1; 
        $stmt->bind_param("sissssi", $uuid, $idState, $createdAt, $description, $userAgent, $location, $risk);
        
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        
        if ($row) {
            return Response::errorMessage($row["success"],$row["success"]);
        }

        return Response::errorMessage(false,"No se recibió respuesta del servidor");

    } catch (Throwable $e) {
        return ["status" => false, "message" => "Error en BD: " . $e->getMessage()];
    }
}

}