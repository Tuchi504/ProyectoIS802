<?php

include_once __DIR__ ."/../Services/CaseInfoProcess.php";
include_once __DIR__ ."/../Utils/Response.php";

class CaseInfoController {

    /**
     * Obtiene la información completa de un caso y lo bloquea para el usuario de sesión.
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