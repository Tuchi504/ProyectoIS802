<?php 
include_once __DIR__."/../Repository/CaseDAO.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Config/Configurations.php";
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

    public function getCases(int $page, ?string $startDate, ?string $endDate, ?int $urgencyLevel, ?int $caseStatus, ?string $riskTypes) : array {
        $limitCases = Configurations::ITEMS_PER_PAGE;
        $page = Validator::clearHTML($page);
        if (!Validator::isNumber($page)) {
            return Response::errorMessage(false,"Número de pagina incorrecto");
        }
        $page = (int)$page;
        if ($page < 1) {
            $page = 1;
        }
        $offset = ($page - 1) * $limitCases;
        $cases = $this->caseDAO->getCases($limitCases,$offset,$startDate,$endDate,$urgencyLevel,$caseStatus,$riskTypes);
        $totalResults = $cases["total"];
        $numPages = ceil($totalResults/$limitCases);
        unset($cases["total"]);
        return ["status"=>true,"numPages"=>$numPages,"data"=>$cases["data"]];
    }

    public function getCasesByIdOrTitle(string $title,string $idCase) : array {
        return $this->caseDAO->getCasesByIdOrTitle($title,(int)$idCase);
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

    /**
     * Desbloquea un caso cuado un analista deja de revisarlo
     * @version 1.0
     * @since 2026/03/30
     * @return array contiene un estado y mensaje si se realizon con éxito o no.
     */
    public function unlockCase(string $idReport) : array {

        if (session_status() === PHP_SESSION_NONE) {

            session_start(); 
        }
        $idUser = (int)$_SESSION["ID_USER"];

        return $this->caseDAO->unlockReport((int)$idReport,$idUser);
    }

    /**
     * Asigna el caso al analista que lo está revisando.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @param array $data Contiene el id del caso a asignar.
     * @return array Contiene un estado y mensaje si se realizó con éxito o no.
     */
    public function assignCaseToMe(array $data) : array {

        if (session_status() === PHP_SESSION_NONE) {
            session_start(); 
        }
        $userId = $_SESSION["ID_USER"] ?? null;

        if (!$userId) {
            return Response::errorMessage(false, "No hay sesión iniciada");
        }

        try {
            $caseId = (int)$data["caseId"];
            return $this->caseDAO->assignCaseToMe($caseId,$userId);
        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }
    /**
     * Asigna el caso al analista que lo está revisando.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @param array $data Contiene el id del caso y la nota que va a guardar .
     * @return array Contiene un estado y mensaje si se realizó con éxito o no.
     */
    public function saveNote(array $data): array {

        if (session_status() === PHP_SESSION_NONE) {
            session_start(); 
        }

        $note = $data["note"];
        $idCase = $data["idCase"];
        $userId = $_SESSION["ID_USER"] ?? null;

        if (!$userId) {
            return Response::errorMessage(false, "No hay sesión iniciada");
        }

        try {
            $result = $this->caseDAO->saveNote($note, $idCase, $userId);
            
            if ($result["status"]) {
                $result["userName"] = $_SESSION['USER_NAME'] ?? null;
                $result["idUser"] = $userId;
                return $result;
            } else {
                return $result;
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }
}