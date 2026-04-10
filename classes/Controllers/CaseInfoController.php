<?php

include_once __DIR__ ."/../Services/CaseInfoProcess.php";
include_once __DIR__ ."/../Utils/Response.php";
/**
 * Clase encragada de obtener toda la información asociada a un caso como ser reportes,evidencias.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/23
 */
class CaseInfoController {

    /**
     * Obtiene la información completa de un caso y lo bloquea para el usuario de sesión.
     *@author agblandin@unah.hn
    * @version 1.0
    * @since 2026/03/23
     */
    public function getCaseInfo() {
        header("Content-Type: application/json");

        if ($_SERVER["REQUEST_METHOD"] !== "GET") {
            echo Response::errorMethod();
            return;
        }

        try {
            $case = new CaseInfoProcess();
            $idCase = $_GET["idCase"] ?? "";

            $result = $case->getCaseInfo($idCase);
            echo json_encode($result);

        } catch (Throwable $e) {
            echo json_encode(Response::errorMessage(false, "Error ".$e->getMessage()));
        }
    }

    

    
}