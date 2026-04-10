<?php
include_once __DIR__."/../Repository/DashboardDAO.php";
include_once __DIR__."/../Utils/Response.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Config/Configurations.php";


/**
 * Clase encargada de la lógica de negocio y obtención de los datos para el dashboard.
 * Actúa como intermediario entre los controladores y el acceso a datos (DAO).
 * @version 1.0
 * @since 2026/04/06
 * @date 2026/04/06
 */
class DashboardProcess {

    private $dashboardDao;

    public function __construct() {
        $this->dashboardDao = new DashboardDAO();
    }

    /**
     * Obtiene la cantidad de reportes por mes del año actual.
     * @version 1.0
     * @date 2026/03/31
     * @return array meses y la cantidad respectiva de reportes por cada uno.
     */
    public function getReports(): array {
        try {
            return $this->dashboardDao->getReports();
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene la cantidad de casos por mes del año actual.
     * @version 1.0
     * @date 2026/03/31
     * @return array meses y la cantidad respectiva de casos por cada uno.
     */
    public function getCases(): array {
        try {
            return $this->dashboardDao->getCases();
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene las métricas del mes actual.
     * @version 1.0
     * @date 2026/04/06
     * @return array nombre de estadisticas junto a su valor númerico.
     */
    public function getDataMonth(): array {
        try {
            return $this->dashboardDao->getDataMonth();
        }catch(Throwable $e){
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene las métricas del año actual.
     * @version 1.0
     * @date 2026/04/07
     * @return array nombre de estadisticas junto a su valor númerico.
     */
    public function getDataYear(): array {
        try {
            return $this->dashboardDao->getDataYear();
        }catch(Throwable $e){
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene las métricas del semestre actual.
     * @version 1.0
     * @date 2026/04/07
     * @return array nombre de estadisticas junto a su valor númerico.
     */
    public function getDataSemester(): array {
        try {
            return $this->dashboardDao->getDataSemester();
        }catch(Throwable $e){
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    /**
     * Obtiene las métricas en un rango de fechas.
     * @version 1.0
     * @date 2026/04/09
     * @return array nombre de estadisticas junto a su valor númerico.
     */
    public function getDataFilter(string $startDate,string $endDate): array {
        try {
            return $this->dashboardDao->getDataFilter($startDate,$endDate);
        }catch(Throwable $e){
            return Response::errorMessage(false, $e->getMessage());
        }
    }

}