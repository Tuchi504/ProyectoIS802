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
            $sp = "CALL db_case_tracking.SP_GET_STATES_CASE()";

            $result = $connection->execute_query($sp)->getIterator();
            foreach($result as $row){
                $data[] = [
                    "id" => $row["ID_CASE_STATE"] ,
                    "name" => $row["NAME"] 
                ];
            }
            if(empty($data)){
                return Response::errorMessage(false, "No se encontraron estados de caso");
            }
            return ["status" => true, "data" => $data];

        }catch(Throwable $e){
            return Response::errorMessage(false ,"Error ".$e->getMessage());
        }finally{
            if($connection instanceof mysqli){
                $connection->close();
            }
        }
    }

    public function getUrgencyLevels() : array {
        $connection = null;
        $data = [];
        try{
            $connection = $this->con->getConnection();
            $sp = "CALL db_case_tracking.SP_GET_URGENCY_LEVELS()";

            $result = $connection->execute_query($sp)->getIterator();
            foreach($result as $row){
                $data[] = [
                    "id" => $row["ID_URGENCY_LEVEL"] ,
                    "name" => $row["NAME"] 
                ];
            }
            if(empty($data)){
                return Response::errorMessage(false, "No se encontraron niveles de urgencia");
            }
            return ["status" => true, "data" => $data];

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
            $sp = "CALL db_case_tracking.SP_GET_TYPES_RELATION()";

            $result = $connection->execute_query($sp)->getIterator();
            foreach($result as $row){
                $data[] = [
                    "id" => $row["ID_TYPE_RELATION"] ,
                    "name" => $row["NAME"] 
                ];
            }
            return ["status" => true, "data" => $data];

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
     * @version 1.1
     * @since 2026/03/24
     * @param array $data Datos del caso
     * @return array Respuesta con estado 
     */
    public function saveCase(array $data) : array {
        $connection = null;

        try {
            $connection = $this->con->getConnection();
            $sp = "CALL db_case_tracking.SP_INSERT_CASE(?,?,?,?,?,?)";

            $params = [
                $data["title"],
                $data["description"],
                $data["idRiskType"],
                $data["idUser"],
                $data["idsReports"],
                isset($data["relations"]) ? json_encode($data["relations"]) : null
            ];

            $result = $connection->execute_query($sp, $params);

            if ($result && $row = $result->fetch_assoc()) {
                return [
                    "status" => true,
                    "message" => "Caso creado exitosamente",
                    "caseId" => $row["id_case"]
                ];
            }

            return Response::errorMessage(false, "No se pudo ejecutar el procedimiento.");

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    public function getCases(string $title,string $idCase) : array{
      $connection = null;
      $data = [];
      $sp = "CALL db_case_tracking.SP_GET_CASES_SEARCH(?,?)";

      try{
        $connection = $this->con->getConnection();
        $result = $connection->execute_query($sp,[$title,$idCase]);
            foreach ($result as $row) {
            $data[] = [
            "id"           => $row["ID_CASE"],
            "title"        => $row["TITLE"],
            "date"         => $row["CREATED_AT"],
            "urgency"      => $row["URGENCY_NAME"],
            "risk"         => $row["RISK_NAME"],
            "state"        => $row["STATE_NAME"],
            "totalReports" => (int)$row["TOTAL_REPORTS"] 
            ];
        }
        return ["status" => true, "data" => $data];

      }catch(Throwable $e){
        return Response::errorMessage(false,"Error : ".$e->getMessage());
      }finally{
        if($connection instanceof mysqli){
            $connection->close();
        }
      }
      return [];
    }

    public function getSuggestions(string $title, string $description, int $idRiskType, string $idsReports) : array {

        $connection = null;
        $sp = "CALL db_case_tracking.SP_GET_CASES_SUGGESTION(?,?,?,?)";

        try {
            $connection = $this->con->getConnection();

            $result = $connection->execute_query($sp, [$title,$description,$idRiskType,$idsReports]);

            $data = [];

            foreach ($result as $row) {
                $data[] = [
                    "id" => $row["id"],
                    "title" => $row["title"],
                    "riskType" => $row["riskType"],
                    "state" => $row["state"]
                ];
            }

            return ["status" => true,"data" => $data];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

}