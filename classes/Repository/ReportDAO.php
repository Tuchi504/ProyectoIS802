<?php 
include_once __DIR__."/../Utils/ConnectionBD.php";
class ReportDAO{
    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    public function saveReport(string $uuid,string $description, string $userAgent, int $risk,float $longuitude,float $latitude) : array {
    $connection = $this->con->getConnection();
    $sp = "CALL SP_ADD_REPORT(?,?,?,?,?,?)";

    try {
        $stmt = $connection->prepare($sp);
        $stmt->bind_param("sssidd", $uuid, $description,$userAgent,$longuitude,$latitude,$risk);
        
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        
        if ($row) {
            return ["status"=>true,
            "idReport"=>$row["id_report"]
        ];
        }

        return Response::errorMessage(false,"No se recibió respuesta del servidor");

    } catch (Throwable $e) {
        return ["status" => false,"message" => "Error en BD: ".$e->getMessage()];
    }
}

}