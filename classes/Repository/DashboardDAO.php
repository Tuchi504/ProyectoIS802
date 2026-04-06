<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/EnviromentReader.php";

/**
 * Clase encargada del acceso a los datos del data warehouse.
 * @author agblandin@unah.hn cesarmarquez@unah.hn
 * @version 1.1
 * @since 2026/02/25
 */
class DashboardDAO {

    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

    /**
     * Obtiene el listado de los meses con su respectiva cantidad de reportes.
     * @version 1.0
     * @return array Listado de meses con su nombre, número de mes, número de reportes.
     */
    public function getReports(): array{
        $connection = null;
        $sp = "CALL db_warehouse.SP_GET_REPORTS_PER_MONTH()";
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);
            $data = [];
            foreach ($result as $row) {
                $data[] = [
                    "mes"          => $row['mes'],
                    "numero_mes"   => $row['numero_mes'],
                    "num_reportes" => $row['num_reportes']
                ];
            }
            return [
                "status" => true,
                "data"   => $data
            ];
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Obtiene el listado de los meses con su respectiva cantidad de reportes.
     * @version 1.0
     * @return array Listado de meses con su nombre, número de mes, número de reportes.
     */
    public function getCases(): array{
        $connection = null;
        $sp = "CALL db_warehouse.SP_GET_CASES_PER_MONTH()";
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp);
            $data = [];
            foreach ($result as $row) {
                $data[] = [
                    "mes"        => $row['mes'],
                    "numero_mes" => $row['numero_mes'],
                    "num_casos"  => $row['num_casos']
                ];
            }
            return [
                "status" => true,
                "data"   => $data
            ];
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
}