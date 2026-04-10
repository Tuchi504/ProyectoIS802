<?php

include_once __DIR__ ."/../Utils/ConnectionBD.php";
include_once __DIR__ ."/../Utils/Response.php";
/**
 * Clase encargada de obtener y procesar toda la información asociada a un caso como ser los reportes y evidencias de cada caso.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/04/01
 */
class CaseDAO {

    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }
    /**
     * Metódo  encargad de obtebner la información de un caso
     * @since 2026/04/01
     */
    public function getCaseInfo(int $idCase, int $idUser) : array {
        $connection = null;

        try {
            $connection = $this->con->getConnection();

            $sp = "CALL db_case_tracking.SP_GET_CASE_INFO(?, ?)";
            $result = $connection->execute_query($sp, [$idCase, $idUser]);

            $row = $result->fetch_assoc();

            if (!$row) {
                return Response::errorMessage(false, "No se encontró el caso o no pudo bloquearse");
            }

            $solution = json_decode($row["solution"], true);

        
            if (!$solution) {
                $solution = [
                    "userName" => null,
                    "createdAt" => null,
                    "description" => null,
                    "evidences" => []
                ];
            } else {
                $solution["evidences"] = $solution["evidences"] ?? [];
            }

            $case = [
                "caseId" => (int)$row["caseId"],
                "createdAt" => $row["createdAt"],
                "createdBy" => $row["createdBy"],
                "title" => $row["title"],
                "description" => $row["description"],
                "urgencyLevel" => $row["urgencyLevel"],
                "riskType" => $row["riskType"],
                "assignedTo" => $row["assignedTo"],
                "isAssignedToMe" => (bool)$row["isAssignedToMe"],
                "caseState" => $row["caseState"],
                "lockedBy" => $row["lockedBy"],
                "lockedAt" => $row["lockedAt"],
                "associatedReports" => json_decode($row["associatedReports"], true) ?? [],
                "relatedCases" => json_decode($row["relatedCases"], true) ?? [],
                "caseNotes" => json_decode($row["caseNotes"], true) ?? [],
                "solution" => $solution
            ];

            return ["status" => true,"data" => $case  ];

        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error en BD: ".$e->getMessage());
        } finally {
            if ($connection instanceof mysqli) {
                $connection->close();
            }
        }
    }
}