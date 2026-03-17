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
}