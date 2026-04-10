<?php
include_once __DIR__."/../Services/DashboardProcess.php";
include_once __DIR__."/../Utils/Response.php";

/**
 * Controlador encargado de gestionar las peticiones HTTP relacionadas con la vista de dashboard.
 * @version 1.0
 * @since 2026/04/06
 * @date 2026/04/06
 */
class DashboardController {

    private $dashboardProcces;

    public function __construct() {
        $this->dashboardProcces = new DashboardProcess();
    }

    /**
     * Método para obtener la cantidad de reportes por mes a través de una petición GET.
     * @version 1.0
     * @date 2026/04/06
     */
    public function getReports() {
        header("Content-Type: application/json");
        if($_SERVER["REQUEST_METHOD"] == "GET"){
            return $this->dashboardProcces->getReports();
        }else{
            echo json_encode(Response::errorMethod());
        }
    }

    /**
     * Método para obtener la cantidad de casos por mes a través de una petición GET.
     * @version 1.0
     * @date 2026/04/06
     */
    public function getCases() {
        header("Content-Type: application/json");
        if($_SERVER["REQUEST_METHOD"] == "GET"){
            return $this->dashboardProcces->getCases();
        }else{
            echo json_encode(Response::errorMethod());
        }
    }

    /**
     * Método para obtener las metricas del mes actual
     * @version 1.0
     * @date 2026/04/06
     */
    public function getDataMonth(){
        header("Content-Type: application/json");
        if($_SERVER["REQUEST_METHOD"] == "GET"){
            $result = $this->dashboardProcces->getDataMonth();
            return $result;
        }else{
            return Response::errorMethod();
        }
    }

    /**
     * Método para obtener las metricas del año actual
     * @version 1.0
     * @date 2026/04/07
     */
    public function getDataYear(){
        header("Content-Type: application/json");
        if($_SERVER["REQUEST_METHOD"] == "GET"){
            $result = $this->dashboardProcces->getDataYear();
            return $result;
        }else{
            return Response::errorMethod();
        }
    }

    /**
     * Método para obtener las metricas del semestre actual
     * @version 1.0
     * @date 2026/04/07
     */
    public function getDataSemester(){
        header("Content-Type: application/json");
        if($_SERVER["REQUEST_METHOD"] == "GET"){
            $result = $this->dashboardProcces->getDataSemester();
            return $result;
        }else{
            return Response::errorMethod();
        }
    }

    /**
     * Método para obtener las metricas en un rango de fechas.
     * @version 1.0
     * @date 2026/04/09
     */
    public function getDataFilter($startDate,$endDate){
        header("Content-Type: application/json");
        if($_SERVER["REQUEST_METHOD"] == "GET"){
            if(!empty($startDate)&&!empty($endDate)){
                $result = $this->dashboardProcces->getDataFilter($startDate,$endDate);
                return $result;
            }else{
                echo json_encode(["status"=>false,"message"=>"FALTAN DATOS DE FECHA"]);
            }
        }else{
            return Response::errorMethod();
        }
    }

}