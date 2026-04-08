<?php

include_once __DIR__ ."/../Repository/CaseInfoDAO.php";
include_once __DIR__ ."/../Repository/ReportDAO.php";
include_once __DIR__ ."/../Utils/Validator.php";
include_once __DIR__ ."/../Utils/Response.php";
include_once __DIR__ ."/../Config/Configurations.php";

class CaseInfoProcess {

    private $caseDAO;
    private $report;

    public function __construct() {
        $this->caseDAO = new CaseDAO();
        $this->report = new CaseDAO();
    }

    public function getCaseInfo(string $idCase) : array {
        try {
            if (!Validator::isNumber($idCase)) {
                return Response::errorMessage(false, "El id del caso es inválido");
            }

            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }

            $idUser = $_SESSION["ID_USER"] ?? null;
            if (!$idUser) {
                return Response::errorMessage(false, "No hay sesión iniciada");
            }

            $idCase = (int)$idCase;
            $idUser = (int)$idUser;

            $result = $this->caseDAO->getCaseInfo($idCase, $idUser);

            if (!$result["status"]) {
                return $result;
            }

            $case = $result["data"];

            $evidences = $case["solution"]["evidences"] ?? [];

            foreach ($evidences as &$evidencia) {
                if (!empty($evidencia["url"])) {
                    $evidencia["url"] = $this->getUrl($evidencia["url"]);
                }
            }

            $case["solution"]["evidences"] = $evidences;

            return [
                "status" => true,
                "data" => $case
            ];

        } catch (Throwable $e) {
            return Response::errorMessage(false, $e->getMessage());
        }
    }

    public function getUrl(string $path) : string {
        $token = base64_encode($path);
        return "/reports/ViewEvidence.php?file=" . urlencode($token);
    }
}