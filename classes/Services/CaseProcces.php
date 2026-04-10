<?php 
include_once __DIR__."/../Repository/CaseDAO.php";
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Config/Configurations.php";
include_once __DIR__."/EvidenceFile.php";
/**
* Se encarga de procesar y obtener información de los casos.
* @version 1.0
* @since 2026/03/23
*/
class CaseProcces{

    private $caseDAO;
    private $evidenceFileService;
    /**
     * Constructor que inicializa instancia del caseDAO
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/23
     */
    public function __construct(){
       $this->caseDAO = new CaseDAO();
       $this->evidenceFileService = new EvidenceFileService();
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
     * @param array data contienes los valores para crear un caso 
     * @return array Contiene un estado y mensaje que comunican si se creo el caso con éxito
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
    /**
     * Obtiene una lista paginada de casos guardados
     * @version 1.0
     * @since 2026/03/23
     */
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

    public function getCasesByTitle(string $title) : array {
        return $this->caseDAO->getCasesByTitle($title);
    }

     /**
     * obtiene una lista de casos similares de acurdo a diversos parametros
     * @version 1.0
     * @since 2026/03/26
     * @param array Contiene los diversos parametros que se usaran para filtrar
     * @return array Lista de casos que coinciden con los parametros
     */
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
    /**
     * Desvincular caso de un reporte asociado
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @param array $data Contiene el id del caso y el reporte que se va a desvincular .
     * @return array Contiene un estado y mensaje si se realizó con éxito o no.
     */
    public function unlinkReport(int $idReport,int $idCase,string $justification,array $files): array {

        try {
            if (!isset($files) || empty($files['name'][0])) {
                return Response::errorMessage(false, "No se recibieron archivos");
            }

            $processedFiles = $this->evidenceFileService->processFiles($files);
            $evidencesForDB = [];

            foreach ($processedFiles as $file) {
                $evidencesForDB[] = [
                    "filePath" => $file["filePath"],
                    "fileName" => $file["fileName"],
                    "fileMimeType" => $file["fileMimeType"]
                ];
            }

            session_start();
            $idUser = $_SESSION['ID_USER'];

            $result = $this->caseDAO->unlinkReport($idCase,$idReport,$idUser,$justification,$evidencesForDB);

            if ($result["status"]) {

                $uploaded = $this->evidenceFileService->uploadFiles($processedFiles);

                if (!$uploaded) {
                    return Response::errorMessage(false, "Error al subir archivos a S3");
                }
            }
            return $result;

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }
    /**
     * Guarda una solución de un caso
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @param array $evidences Contiene el conjunto de evidencias.
     * @param string $description Descripción asociada a la solución
     * @param int $idCase identificador del caso
     * @return array Contiene un estado y mensaje si se realizó con éxito o no.
     */
    public function saveSolution(array $evidences, ?string $description, int $idCase): array {

        try {
            if (empty($evidences['name'][0])) {
                return Response::errorMessage(false, "No se recibieron archivos");
            }

            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }

            $idUser = $_SESSION['ID_USER'] ?? null;
            if (!$idUser) {
                return Response::errorMessage(false, "No hay sesión iniciada");
            }

            $processedFiles = $this->evidenceFileService->processFiles($evidences);

            $evidencesForDB = [];
            foreach ($processedFiles as $file) {
                $evidencesForDB[] = [
                    "filePath" => $file["filePath"],
                    "fileName" => $file["fileName"],
                    "fileMimeType" => $file["fileMimeType"]
                ];
            }
             
            $uploaded = $this->evidenceFileService->uploadFiles($processedFiles);
            if (!$uploaded) {
                return Response::errorMessage(false, "Error al subir archivos a S3");
            }

            return $this->caseDAO->saveSolution($idCase, $idUser, $description, $evidencesForDB);

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }
}