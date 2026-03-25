<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";
/**
 * Clase encargada del acceso a los datos de los casos .
 * @version 1.0
 * @since 2026/03/23
 */
class CaseDAO {

    private $con;

    /**
     * Constructor de la clase que inicializa el objeto de conexión.
     * @version 1.0
     * @since 2026/03/23
     */
    public function __construct() {
        $this->con = new ConnectionBD();
    }
    
    /**
     * Obtiene el catálogo de estados disponibles para los casos.
     * @version 1.0
     * @since 2026/03/23
     * @return array Listado de estados de caso
     */
    public function getStatesCase() : array {
        $connection = null;
        $data = [];
        try{
            $connection = $this->con->getConnection();
            $sp = "CALL db_case_tracking.GET_STATES_CASE()";

            $result = $connection->execute_query($sp)->getIterator();
            foreach($result as $row){
                $data[] = [
                    "id" => $row["ID_CASE_STATE"] ,
                    "name" => $row["NAME"] 
                ];
            }
            return $data;

        }catch(Throwable $e){
            return Response::errorMessage(false ,"Error ".$e->getMessage());
        }finally{
            if($connection instanceof mysqli){
                $connection->close();
            }
        }
    }

    /**
     * Obtiene el catálogo de tipos de relaciónes de los casos disponibles.
     * @version 1.0
     * @since 2026/03/23
     * @return array Listado de estados de tipos de relación
     */
    public function getTypesRelation() : array {
        $connection = null;
        $data = [];
        try{
            $connection = $this->con->getConnection();
            $sp = "CALL db_case_tracking.GET_TYPES_RELATION()";

            $result = $connection->execute_query($sp)->getIterator();
            foreach($result as $row){
                $data[] = [
                    "id" => $row["ID_TYPE_RELATION"] ,
                    "name" => $row["NAME"] 
                ];
            }
            return $data;

        }catch(Throwable $e){
            return Response::errorMessage(false ,"Error ".$e->getMessage());
        }finally{
            if($connection instanceof mysqli){
                $connection->close();
            }
        }
    }

    /**
     * Inserta un nuevo caso llamando al Stored Procedure.
     * @version 1.0
     * @since 2026/03/24
     * @param array $data Datos del caso
     * @return array Respuesta con estado 
     */
    public function saveCase(array $data) : array {
        $connection = null;
        try {
            $connection = $this->con->getConnection();
            $sp = "CALL db_case_tracking.INSERT_CASE(?,?,?,?,?,?,?)";

            $params = [
                $data["title"],
                $data["description"],
                $data["idUrgencylevel"],
                $data["idrisktype"],
                $data["idUser"],
                $data["idCaseState"],
                $data["idsReports"]
            ];

            $result = $connection->execute_query($sp, $params);

            if ($result) {
                return Response::errorMessage(true, "Caso creado exitosamente.");
            }

            return Response::errorMessage(false, "No se pudo ejecutar el procedimiento de inserción.");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error " . $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    public function getCases() : array{

      return [];
    }

}