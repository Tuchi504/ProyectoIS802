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
}