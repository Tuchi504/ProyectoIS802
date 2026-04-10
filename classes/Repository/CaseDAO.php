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
     /**
     * Obtiene el catálogo de niveles de urgencia
     * @version 1.0
     * @since 2026/03/23
     * @return array Listado de los niveles de urgencia
     */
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
     /**
     * Obtiene el listado paginado de reportes creados
     * @version 1.0
     * @since 2026/03/23
     * @return array Listado de estados de caso
     */
    public function getCases(int $limit, int $offset, ?string $startDate, ?string $endDate, ?int $urgencyLevel, ?int $caseStatus, ?string $riskTypes) : array {
        $connection = null;
        $data = [];
        $sp = "CALL db_case_tracking.SP_GET_CASES_FILTERED(?,?,?,?,?,?,?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$limit, $offset, $riskTypes, $urgencyLevel, $caseStatus, $startDate, $endDate]);

            $totalRecords = 0;
            foreach ($result as $row) {
                $totalRecords = (int)$row["TOTAL_RECORDS"];

                $data[] = [
                    "ID_CASE" => $row["ID_CASE"],
                    "CREATED_AT" => $row["CREATED_AT"],
                    "TITLE" => $row["TITLE"],
                    "URGENCY_LEVEL" => $row["URGENCY_LEVEL"],
                    "RISK_TYPE" => $row["RISK_TYPE"],
                    "CASE_STATE" => $row["CASE_STATE"],
                    "REPORTS_COUNT" => (int)$row["REPORTS_COUNT"]
                ];
            }

            return ["status" => true, "total" => $totalRecords, "data" => array_values($data)];
        }catch(Throwable $e){
            return Response::errorMessage(false, "Error en DAO: ".$e->getMessage());
        }finally{
            if($connection instanceof mysqli){
                $connection->close();
            }
        }
    }
    
    public function getCasesByTitle(string $title) : array{
      $connection = null;
      $data = [];
      $sp = "CALL db_case_tracking.SP_GET_CASES_SEARCH(?)";

      try{
        $connection = $this->con->getConnection();
        $result = $connection->execute_query($sp,[$title]);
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
     /**
     * Obtiene una lista de casos similares a una descripción o titulo.
     * @version 1.0
     * @since 2026/03/23
     * @return array Listado de casos que tienen coincidencias
     */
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

    /**
     * Desbloquea un Case
     * @version 1.2
     * @param int $idUser id del usuario 
     * @param int $idReport id del caso
     * @return array mensaje de confirmación si se desbloqueó el reporte.
     */
    public function unlockReport(int $idCase,int $idUser) : array {
        $connection = null;
        $sp = "CALL db_case_tracking.SP_UNLOCK_CASE(?,?)"; 
        
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$idCase,$idUser]);
            if($connection->affected_rows > 0){
                return Response::errorMessage(true,"Caso desbloqueado");
            }else{
                return Response::errorMessage(false,"Este usuario no puede desbloquear el Caso");
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false,$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){ 
                $connection->close(); 
            }
        }
    }
    /**
     * Desvincula un reporte asociado a un caso
     * @version 1.2
     * @param int $idReport id del reporte
     * @param int $idReport id del caso
     * @return array mensaje de confirmación si se desbloqueó el reporte.
     */
    public function unlinkReport(int $idCase,int $idReport,int $idUser,string $message,array $evidence) : array {
        $connection = null;
        $sp = "CALL db_audit.SP_UNLINK_REPORT(?,?,?,?,?)"; 
        
        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$idReport,$idCase,$idUser,$message,json_encode($evidence)]);
            return Response::errorMessage(true,"Reporte desvinculado");

        } catch (Throwable $e) {
            return Response::errorMessage(false,$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){ 
                $connection->close(); 
            }
        }
    }

    /**
     * Asigna un caso al usuario actual.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @param int $idCase Id del caso a asignar.
     * @param int $idUser Id del usuario.
     * @return array Mensaje de confirmación si se asignó el caso.
     */
    public function assignCaseToMe(int $idCase, int $idUser) : array {
        $connection = null;
        $sp = "CALL db_case_tracking.SP_ASSIGN_CASE_TO_ME(?,?)";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp, [$idCase,$idUser]);
            if($connection->affected_rows > 0){
                return Response::errorMessage(true,"Caso asignado");
            }else{
                return Response::errorMessage(false,"Este usuario no puede asignarse el caso");
            }
        } catch (Throwable $e) {
            return Response::errorMessage(false,$e->getMessage());
        } finally {
            if ($connection instanceof mysqli){
                $connection->close();
            }
        }
    }

    /**
     * Agrega una nota a un caso
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @param int $idCase Id del caso que va a adjuntar la nota
     * @param int $idUser Id del usuario.
     * @return array Mensaje de confirmación si se registro la nota el caso.
     */
    public function saveNote(string $note, int $idCase, int $idUser): array {
        $connection = null;
        $sp = "CALL db_case_tracking.SP_ADD_NOTE(?,?,?)";

        try {
            $connection = $this->con->getConnection();

            $result = $connection->execute_query($sp, [$note, $idCase, $idUser]);

            $data = $result->fetch_assoc();

            if ($data && isset($data['CREATED_AT'])) {
                return ([
                    "status" => true,
                    "created_at" => $data['CREATED_AT']
                ]);
            } else {
                return Response::errorMessage(false, "No se pudo guardar la nota");
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }

    /**
     * Guarda la solución de un caso 
     * @version 1.1
     * @param int $idCase Identificador único del caso.
     * @param string $description mensaje de la solución
     * @param array $files Conjuto de evidencias para justificar la solución
     * @since 2026/03/31
     * @return array Confirmación  o mensaje de error de la inserción
     */
    public function saveSolution(int $idCase,int $idUser,string $description,array $jsonEvidences) : array {
        $connection = null;
        $sp = "CALL db_case_tracking.SP_SAVE_SOLUTION(?,?,?,?)";

        try {
            $connection = $this->con->getConnection();

            $connection->execute_query($sp, [$idCase,$idUser,$description,json_encode($jsonEvidences)]);

            return Response::errorMessage(true, "Solución guardada correctamente");

        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
}