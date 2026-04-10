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

    /**
     * Obtiene una lista con todas las metricas de interes del mes actual.
     * @version 1.0
     * @return array estadisticas simples, número de casos por estado, número de reportes por estado, número de reportes por tipo de riesgo, número de evidencias por tipo de archivo, cantidad  
     */
    public function getDataMonth(): array {
        $connection = null;
        try {
            $connection = $this->con->getConnection();
            $r1  = $connection->execute_query("CALL db_warehouse.SP_GET_SIMPLE_METRICS_MONTH()");
            $row = $r1->fetch_assoc();
            $simples = [
                "num_reincidencias" => $row['num_reincidencias'],
                "num_consecuencias" => $row['num_consecuencias'],
                "num_pendientes"    => $row['num_pendientes']
            ];

            $estados_casos = [];
            $r2 = $connection->execute_query("CALL db_warehouse.SP_GET_CASE_STATES_MONTH()");
            foreach ($r2 as $row) {
                $estados_casos[] = [
                    "estado"    => $row['estado'],
                    "num_casos" => $row['num_casos']
                ];
            }

            $estados_reportes = [];
            $r3 = $connection->execute_query("CALL db_warehouse.SP_GET_REPORT_STATES_MONTH()");
            foreach ($r3 as $row) {
                $estados_reportes[] = [
                    "estado"       => $row['estado'],
                    "num_reportes" => $row['num_reportes']
                ];
            }

            $tipos_riesgo = [];
            $r4 = $connection->execute_query("CALL db_warehouse.SP_GET_RISK_TYPES_MONTH()");
            foreach ($r4 as $row) {
                $tipos_riesgo[] = [
                    "tipo_riesgo"  => $row['tipo_riesgo'],
                    "num_reportes" => $row['num_reportes']
                ];
            }

            $tipos_archivo = [];
            $r5 = $connection->execute_query("CALL db_warehouse.SP_GET_MIME_TYPES_MONTH()");
            foreach ($r5 as $row) {
                $tipos_archivo[] = [
                    "tipo_archivo"   => $row['tipo_archivo'],
                    "num_evidencias" => $row['num_evidencias']
                ];
            }

            $descarded = [];
            $r6 = $connection->execute_query("CALL db_warehouse.SP_GET_DISCARDED_EVD_MONTH()");
            foreach ($r6 as $row) {
                $descarded[] = [
                    "num_descartadas"  => $row['num_descartadas']
                ];
            }

            return [
                "status" => true,
                "data"   => [
                    "simples"          => $simples,
                    "estados_casos"    => $estados_casos,
                    "estados_reportes" => $estados_reportes,
                    "tipos_riesgo"     => $tipos_riesgo,
                    "tipos_archivo"    => $tipos_archivo,
                    "descartadas"      => $descarded
                ]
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
     * Obtiene una lista con todas las metricas de interes del año actual.
     * @version 1.0
     * @return array estadisticas simples, número de casos por estado, número de reportes por estado, número de reportes por tipo de riesgo, número de evidencias por tipo de archivo, cantidad  
     */
    public function getDataYear(): array {
        $connection = null;
        try {
            $connection = $this->con->getConnection();
            $r1  = $connection->execute_query("CALL db_warehouse.SP_GET_SIMPLE_METRICS_YEAR()");
            $row = $r1->fetch_assoc();
            $simples = [
                "num_reincidencias" => $row['num_reincidencias'],
                "num_consecuencias" => $row['num_consecuencias'],
                "num_pendientes"    => $row['num_pendientes']
            ];

            $estados_casos = [];
            $r2 = $connection->execute_query("CALL db_warehouse.SP_GET_CASE_STATES_YEAR()");
            foreach ($r2 as $row) {
                $estados_casos[] = [
                    "estado"    => $row['estado'],
                    "num_casos" => $row['num_casos']
                ];
            }

            $estados_reportes = [];
            $r3 = $connection->execute_query("CALL db_warehouse.SP_GET_REPORT_STATES_YEAR()");
            foreach ($r3 as $row) {
                $estados_reportes[] = [
                    "estado"       => $row['estado'],
                    "num_reportes" => $row['num_reportes']
                ];
            }

            $tipos_riesgo = [];
            $r4 = $connection->execute_query("CALL db_warehouse.SP_GET_RISK_TYPES_YEAR()");
            foreach ($r4 as $row) {
                $tipos_riesgo[] = [
                    "tipo_riesgo"  => $row['tipo_riesgo'],
                    "num_reportes" => $row['num_reportes']
                ];
            }

            $tipos_archivo = [];
            $r5 = $connection->execute_query("CALL db_warehouse.SP_GET_MIME_TYPES_YEAR()");
            foreach ($r5 as $row) {
                $tipos_archivo[] = [
                    "tipo_archivo"   => $row['tipo_archivo'],
                    "num_evidencias" => $row['num_evidencias']
                ];
            }

            $descarded = [];
            $r6 = $connection->execute_query("CALL db_warehouse.SP_GET_DISCARDED_EVD_YEAR()");
            foreach ($r6 as $row) {
                $descarded[] = [
                    "num_descartadas"  => $row['num_descartadas']
                ];
            }

            return [
                "status" => true,
                "data"   => [
                    "simples"          => $simples,
                    "estados_casos"    => $estados_casos,
                    "estados_reportes" => $estados_reportes,
                    "tipos_riesgo"     => $tipos_riesgo,
                    "tipos_archivo"    => $tipos_archivo,
                    "descartadas"      => $descarded
                ]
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
     * Obtiene una lista con todas las metricas de interes del semestre actual.
     * @version 1.0
     * @return array estadisticas simples, número de casos por estado, número de reportes por estado, número de reportes por tipo de riesgo, número de evidencias por tipo de archivo, cantidad  
     */
    public function getDataSemester(): array {
        $connection = null;
        try {
            $connection = $this->con->getConnection();
            $r1  = $connection->execute_query("CALL db_warehouse.SP_GET_SIMPLE_METRICS_SEMESTER()");
            $row = $r1->fetch_assoc();
            $simples = [
                "num_reincidencias" => $row['num_reincidencias'],
                "num_consecuencias" => $row['num_consecuencias'],
                "num_pendientes"    => $row['num_pendientes']
            ];

            $estados_casos = [];
            $r2 = $connection->execute_query("CALL db_warehouse.SP_GET_CASE_STATES_SEMESTER()");
            foreach ($r2 as $row) {
                $estados_casos[] = [
                    "estado"    => $row['estado'],
                    "num_casos" => $row['num_casos']
                ];
            }

            $estados_reportes = [];
            $r3 = $connection->execute_query("CALL db_warehouse.SP_GET_REPORT_STATES_SEMESTER()");
            foreach ($r3 as $row) {
                $estados_reportes[] = [
                    "estado"       => $row['estado'],
                    "num_reportes" => $row['num_reportes']
                ];
            }

            $tipos_riesgo = [];
            $r4 = $connection->execute_query("CALL db_warehouse.SP_GET_RISK_TYPES_SEMESTER()");
            foreach ($r4 as $row) {
                $tipos_riesgo[] = [
                    "tipo_riesgo"  => $row['tipo_riesgo'],
                    "num_reportes" => $row['num_reportes']
                ];
            }

            $tipos_archivo = [];
            $r5 = $connection->execute_query("CALL db_warehouse.SP_GET_MIME_TYPES_SEMESTER()");
            foreach ($r5 as $row) {
                $tipos_archivo[] = [
                    "tipo_archivo"   => $row['tipo_archivo'],
                    "num_evidencias" => $row['num_evidencias']
                ];
            }

            $descarded = [];
            $r6 = $connection->execute_query("CALL db_warehouse.SP_GET_DISCARDED_EVD_SEMESTER()");
            foreach ($r6 as $row) {
                $descarded[] = [
                    "num_descartadas"  => $row['num_descartadas']
                ];
            }

            return [
                "status" => true,
                "data"   => [
                    "simples"          => $simples,
                    "estados_casos"    => $estados_casos,
                    "estados_reportes" => $estados_reportes,
                    "tipos_riesgo"     => $tipos_riesgo,
                    "tipos_archivo"    => $tipos_archivo,
                    "descartadas"      => $descarded
                ]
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
     * Obtiene una lista con todas las metricas de interes en un rango de fecha.
     * @version 1.0
     * @return array estadisticas simples, número de casos por estado, número de reportes por estado, número de reportes por tipo de riesgo, número de evidencias por tipo de archivo, cantidad  
     */
    public function getDataFilter(string $startDate,string $endDate): array{
        $connection = null;
        try {
        $connection = $this->con->getConnection();
        $r1  = $connection->execute_query("CALL db_warehouse.SP_GET_SIMPLE_METRICS_FILTER(?, ?)", [$startDate, $endDate]);
        $row = $r1->fetch_assoc();
        $simples = [
            "num_reincidencias" => $row['num_reincidencias'],
            "num_consecuencias" => $row['num_consecuencias'],
            "promedio_dias"     => $row['promedio_dias'],
            "num_pendientes"    => $row['num_pendientes']
        ];

        $estados_casos = [];
        $r2 = $connection->execute_query("CALL db_warehouse.SP_GET_CASE_STATES_FILTER(?, ?)", [$startDate, $endDate]);
        foreach ($r2 as $row) {
            $estados_casos[] = [
                "estado"    => $row['estado'],
                "num_casos" => $row['num_casos']
            ];
        }

        $estados_reportes = [];
        $r3 = $connection->execute_query("CALL db_warehouse.SP_GET_REPORT_STATES_FILTER(?, ?)", [$startDate, $endDate]);
        foreach ($r3 as $row) {
            $estados_reportes[] = [
                "estado"       => $row['estado'],
                "num_reportes" => $row['num_reportes']
            ];
        }

        $tipos_riesgo = [];
        $r4 = $connection->execute_query("CALL db_warehouse.SP_GET_RISK_TYPES_FILTER(?, ?)", [$startDate, $endDate]);
        foreach ($r4 as $row) {
            $tipos_riesgo[] = [
                "tipo_riesgo"  => $row['tipo_riesgo'],
                "num_reportes" => $row['num_reportes']
            ];
        }

        $tipos_archivo = [];
        $r5 = $connection->execute_query("CALL db_warehouse.SP_GET_MIME_TYPES_FILTER(?, ?)", [$startDate, $endDate]);
        foreach ($r5 as $row) {
            $tipos_archivo[] = [
                "tipo_archivo"   => $row['tipo_archivo'],
                "num_evidencias" => $row['num_evidencias']
            ];
        }

        $descarded = [];
        $r6  = $connection->execute_query("CALL db_warehouse.SP_GET_DISCARDED_EVD_FILTER(?, ?)", [$startDate, $endDate]);
        foreach ($r6 as $row) {
            $descarded[] = [
                "num_descartadas"  => $row['num_descartadas']
            ];
        }
        return [
            "status" => true,
            "data"   => [
                "simples"          => $simples,
                "estados_casos"    => $estados_casos,
                "estados_reportes" => $estados_reportes,
                "tipos_riesgo"     => $tipos_riesgo,
                "tipos_archivo"    => $tipos_archivo,
                "descartadas"      => $descarded
            ]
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