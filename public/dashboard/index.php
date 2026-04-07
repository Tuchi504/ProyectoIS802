<?php
include_once __DIR__."/../../classes/Utils/AcccesControl.php";
AcccesControl::checkAuth();
AcccesControl::checkPermission("Analista de estadísticas");
?>

<!DOCTYPE html>
<html lang="es">

    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Dashboard - SIVISO</title>
        <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap.min.css">
        <link rel="stylesheet" href="../assets/css/dashboard/style.css">
        <link rel="shortcut icon" href="../assets/icon/siviso.ico" type="image/x-icon">
    </head>

    <body>
        
        <custom-navbar
            data-navbar-mode="private"
            data-logout-button-id="logout-button"
            data-api-url-logout="/api/login/delete/">
        </custom-navbar>
        
        <main>
            <dashboard-display data-api-url="/api/statistics/get/index.php"></dashboard-display>
        </main>       

        <script src="../assets/js/chart.js/chart.umd.min.js"></script>
        <script type="module" src="../assets/js/module/dashboard/main-dashboard.js"></script>
        <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>

    </body>

</html>