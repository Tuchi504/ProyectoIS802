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

    public function getUrgencyLevels() : array {
        return $this->caseDAO->getUrgencyLevels();
    }
    
    /**
     * Guarda un nuevo caso 
     * @version 1.0
     * @since 2026/03/23
     */
   public function saveCase(array $data) : array {

        try {

            if (empty($data['title']) || empty($data['description']) || empty($data['idRiskType'])) {
                return Response::errorMessage(false,"Faltan campos obligatorios");
            }

            session_start();
            $userId = $_SESSION["ID_USER"] ?? null;

            if (!$userId) {
                return Response::errorMessage(false, "No hay sesión iniciada");
            }

            $caseData = [
                "title" => trim($data["title"]),
                "description" => trim($data["description"]),
                "idRiskType" => (int)$data["idRiskType"],
                "idUser" => $userId,
                "idsReports" => $data["idsReports"] ?? ""
            ];

            if (!empty($data["idRelationType"]) && !empty($data["idCaseToBeRelated"])) {
                $caseData["relations"] = [
                    [
                        "caseId" => (int)$data["idCaseToBeRelated"],
                        "relationTypeId" => (int)$data["idRelationType"]
                    ]
                ];
            }

            return $this->caseDAO->saveCase($caseData);

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    public function getCases(string $title,string $idCase) : array {
        return $this->caseDAO->getCases($title,(int)$idCase);
    }


    public function getSuggestions(array $data) : array {

        try {
            $title = $data["title"] ?? "";
            $description = $data["description"] ?? "";
            $idRiskType = $data["idRiskType"] ?? null;
            $idsReports = $data["idsReports"] ?? "";
            return $this->caseDAO->getSuggestions($title,$description,(int)$idRiskType,$idsReports);
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }
}