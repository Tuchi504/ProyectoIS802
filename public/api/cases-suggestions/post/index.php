<?php 
require_once __DIR__."/../../../../classes/Controllers/CaseController.php";

header("Content-Type: application/json");

if($_SERVER['REQUEST_METHOD'] == 'POST'){
    $case = new CaseController();
    $case->getSuggestions();
} else {
    echo json_encode([
        "status" => false,
        "message" => "Método no permitido"
    ]);
}