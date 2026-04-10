<?php 

include_once __DIR__."/../Services/CaseProcces.php";

/**
 * Controlador encargado de gestionar los casos
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/23
 */
class CaseController{

    private $case;
    /**
     * Constructor que inicializa el servicio de procesamiento de evidencias.
     * @version 1.0
     * @since 2026/03/06
     */
    public function __construct() {
        $this->case = new CaseProcces();
    }
    
    /**
     * Obtiene los estados de los casos guardados
     * @version 1.0
     * @since 2026/03/23
     */
    public function getStatesCase(){
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->case->getStatesCase();
            echo json_encode($result);
        }else {
            echo json_encode(Response::errorMethod());
        }
    }

    /**
     * Obtiene los tipos de relación de los casos
     * @version 1.0
     * @since 2026/03/23
     */
    public function getTypesRelation(){
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->case->getTypesRelation();
            echo json_encode($result);
        }else {
            echo json_encode(Response::errorMethod());
        }
    }
    
    /**
     * Guarda un nuevo caso 
     * @version 1.0
     * @since 2026/03/23
     */
    public function saveCase(){
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            $data = json_decode(file_get_contents("php://input"),true);
            $result = $this->case->saveCase($data);
            echo json_encode($result);
        }else {
            echo json_encode(Response::errorMethod());
        }
    }

    public function getCases() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            try {
                $page = $_GET["page"] ?? 1;
                $startDate = $_GET["startDate"] ?? null;
                $endDate = $_GET["endDate"] ?? null;
                $urgencyLevel = $_GET["urgencyLevel"] ?? null;
                $caseStatus = $_GET["caseStatus"] ?? null;
                $riskTypes = $_GET["riskTypes"] ?? null;

                if ($riskTypes) {
                    $riskTypes = json_encode($riskTypes);
                }

                $result = $this->case->getCases($page,$startDate,$endDate,$urgencyLevel,$caseStatus,$riskTypes);
                echo json_encode($result, JSON_UNESCAPED_SLASHES);
            } catch (Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        }
    }
    
    public function getCasesByTitle() {
        header("Content-Type: application/json");
        
        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            
            $title = $_GET["title"] ?? "";

            $result = $this->case->getCasesByTitle($title);
            echo json_encode($result);
        }else{
            echo json_encode(Response::errorMethod());
        }      
    }

    public function getSuggestions(){
        header("Content-Type: application/json");

        try {

            if ($_SERVER["REQUEST_METHOD"] !== "POST") {
                echo json_encode(Response::errorMethod());
                return;
            }

            $data = json_decode(file_get_contents("php://input"),true);
            $result = $this->case->getSuggestions($data);

            echo json_encode($result);

        } catch (Throwable $e) {
            echo json_encode(Response::errorMessage(false, $e->getMessage()));
        }
    }

    public function getUrgencyLevels() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "GET") {
            $result = $this->case->getUrgencyLevels();
            echo json_encode($result);
        }else {
            echo json_encode(Response::errorMethod());
        }
    }

     /**
     * Desbloquea un reporte cuando un revisor deja de revisarlo
     * @version 1.0
     * @since 2026/03/30
     */
    public function unlockCase() {
        header("Content-Type: application/json");
        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                $uri = $_SERVER["REQUEST_URI"] ?? "";
                $params = explode("/",substr($uri,1));
                $idCase = (string) end($params);
                $result = $this->case->unlockCase($idCase);

                echo json_encode($result);
            } catch(Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }

    /**
     * Asigna el caso al analista que lo está revisando.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     */
    public function assignCaseToMe() {

        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "PUT") {
            try {
                $data = json_decode(file_get_contents("php://input"),true);
                $result = $this->case->assignCaseToMe($data);
                echo json_encode($result);
            } catch (Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }
    /**
     * Registar una nota relacionada  a un caso 
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/07
     */
    public function saveNote() {

        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                $data = json_decode(file_get_contents("php://input"),true);
                $result = $this->case->saveNote($data);
                echo json_encode($result);
            } catch (Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }

    /**
     * Desvincular un caso de un reportes
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/09
     */
    public function unlinkReportOfCase() {
        header("Content-Type: application/json");

        try{
            if ($_SERVER["REQUEST_METHOD"] == "POST") {
                
                $justification = $_POST["justification"] ?? "";
                $idReport = $_POST["idCase"] ?? "";
                $idCase = $_POST["idReport"] ?? "";

                $evidences = $_FILES["evidences"];

                $result = $this->case->unlinkReport($idReport,$idCase,$justification,$evidences);
                echo json_encode($result);
            }
    
        }catch(Throwable $e){
            echo json_encode(Response::errorMessage(false,"Error".$e->getMessage()));
        }
    }

    /**
     * Registar la solucón de un caso
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/04/07
     */
    public function saveSolution() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] == "POST") {
            try {
                $description = $_POST["description"] ?? "";
                $idCase = (int)($_POST["idCase"] ?? 0);
                $evidences = $_FILES["evidences"] ?? null;

                if (!$evidences) {
                    echo json_encode(Response::errorMessage(false, "No se recibieron evidencias"));
                    return;
                }

                $result = $this->case->saveSolution($evidences, $description, $idCase);
                echo json_encode($result);

            } catch (Throwable $e) {
                echo json_encode(Response::errorMessage(false, "Error " . $e->getMessage()));
            }
        } else {
            echo Response::errorMethod();
        }
    }
}