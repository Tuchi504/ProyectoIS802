<?php 
include_once __DIR__."/../Repository/CaseDAO.php";
include_once __DIR__."/../Utils/Validator.php";
class CaseProcces{

    private $caseDAO;
    /**
     * Constructor que inicializa instancia del caseDAO
     * @version 1.0
     * @since 2026/03/23
     */
    public function __construct(){
       $this->caseDAO = new CaseDAO();
    }

    /**
     * Obtiene el listado de tipos de estados de un caso.
     * @version 1.0
     * @since 2026/03/23
     * @return array Catálogo de tipos de estado.
     */
    public function getStatesCase() : array {
        return $this->caseDAO->getStatesCase();
    }

    /**
     * Obtiene el listado de tipos de relación de un caso.
     * @version 1.0
     * @since 2026/03/23
     * @return array Catálogo de tipos de relación.
     */
    public function getTypesRelation() : array {
        return $this->caseDAO->getTypesRelation();
    }
    
    /**
     * Guarda un nuevo caso 
     * @version 1.0
     * @since 2026/03/23
     */
    public function saveCase(array $data) : array {

        if (empty($data['title']) || empty($data['description']) || empty($data['idRiskType'])) {
            return Response::errorMessage(false,"Faltan campos obligatorios (título, descripción o riesgo)");
        }
        /*session_start();
        $userId = $_SESSION["userId"] ?? null; 

        if (!$userId) {
            return Response::errorMessage(false, "NO hay una sesion iniciada");
        }
        */
        $caseData = [
            "title" => trim($data["title"]),
            "description" => trim($data["description"]),
            "idUrgencyLevel"=> $data["idUrgencyLevel"] ?? 1,
            "idRiskType" => (int)$data["idRiskType"],
            "idUser"  => 1, 
            "idsReports" => $data["idsReports"]
        ];

        return $this->caseDAO->saveCase($caseData);
    }


    public function getCases(string $title,string $idCase) : array {
        return $this->caseDAO->getCases($title,(int)$idCase);
    }
}