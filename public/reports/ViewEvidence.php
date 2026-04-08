<?php
include_once __DIR__."/../../classes/Utils/AcccesControl.php"; 
include_once __DIR__."/../../classes/Utils/S3Connection.php";

AcccesControl::checkAuth();
AcccesControl::checkPermission("Revisor de reportes anónimos");

$fileParam = $_GET["file"] ?? null;
$path = base64_decode($fileParam);
$s3 = new S3ConnectionService();

$s3->loadEvidence($path);