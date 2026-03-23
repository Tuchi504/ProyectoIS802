<?php 
include_once __DIR__."/../Repository/CaseDAO.php";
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
     * @return array contiene un status y un mensaje
     */
    public function saveCase(array $data) : array {
        return $this->caseDAO->getStatesCase();
    }
}