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
            <div class="container-fluid rounded border bg-white p-2 m-1 mt-5 d-flex flex-column flex-grow-1 h-100 w-100" id="stats-box">
                <h1 class="text-center my-3">Estadísticas del Sistema</h1>
                <div class="row rounded border border-black mx-2">

                    <div class="col-sm-2 d-flex flex-column border-end border-black p-3" id="configuration-column">
                            <p class="text-muted small text-uppercase fw-bold mb-3">Período</p>
                            <div class="btn-group-vertical w-100" role="group">
                                <input type="radio" class="btn-check" name="periodo" id="month-filter" autocomplete="off">
                                <label class="btn btn-dark" for="month-filter">Último mes</label>

                                <input type="radio" class="btn-check" name="periodo" id="semester-filter" autocomplete="off">
                                <label class="btn btn-dark" for="semester-filter">Último semestre</label>

                                <input type="radio" class="btn-check" name="periodo" id="year-filter" autocomplete="off">
                                <label class="btn btn-dark" for="year-filter">Último año</label>
                            </div>
                    </div> 
                    
                    <div class="col-sm-10" id="stats-column">
                        <div class="row g-4 h-100">           

                            <div class="col-md-8">
                                <div class="bento-item bento-tall bg-warning">
                                    <canvas id="large-chart"></canvas>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="row g-4">
                                    <div class="col-12">
                                        <div class="bento-item bg-success">
                                            <canvas id="small-chart"></canvas>
                                            Small Item 1
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <div class="bento-item bg-danger">
                                            Small Item 2
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-warning text-dark">
                                    <canvas id="mid-chart"></canvas>
                                    Medium Item 1
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-info text-dark">
                                    Medium Item 2
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-secondary">
                                    Medium Item 3
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div> 
        </main>       

        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <script type="module" src="../assets/js/module/dashboard/main-dashboard.js"></script>
        <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
    </body>

</html>