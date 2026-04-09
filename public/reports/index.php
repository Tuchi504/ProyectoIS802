<?php 
include_once __DIR__."/../../classes/Utils/AcccesControl.php";
AcccesControl::checkAuth();
AcccesControl::checkPermission("Revisor de reportes anónimos");
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reportes Anónimos</title>
    <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap-icons.css">
    <link rel="stylesheet" href="../assets/css/reports/style.css">
    <link rel="shortcut icon" sizes="64x64" href="../assets/icon/siviso.ico" type="image/x-icon">
</head>
<body>
    <custom-navbar
        data-navbar-mode="private"
        data-logout-button-id="logout-button"
        data-api-url-logout="/api/login/delete/"
    ></custom-navbar>
    <main class="reports-layout pt-5 mt-3 px-3 px-md-4">
        <reports-header
            data-revisor-name-span-id = "revisor-name-span"
            data-attach-to-case-button-id = "attach-to-case-button"
            data-api-url-user-info-get = "/api/users/info/get/"
            
            data-filter-collapse-id = "filters-collapse"
            data-start-date-filter-id = "start-date-filter"
            data-end-date-filter-id = "end-date-filter"
            data-risk-types-filter-name = "risk-types-filter"
            data-report-status-filter-id = "report-status-filter"
            data-api-url-risk-types-get = "/api/risk-types/get/"
            data-api-url-report-states-get = "/api/report-states/get/"
            ></reports-header>
            <reports-list
            data-report-rows-container-id = "report-rows-container"
            data-api-url-reports-get = "/api/reports/get/"
            data-api-url-report-evidences-get = "/api/report-evidences/get/"

            data-attach-reports-modal-id = "attach-reports-modal"
            data-attach-reports-modal-title-id = "attach-reports-modal-title"
            data-attach-reports-selected-reports-count-id = "attach-reports-selected-reports-count"
            data-attach-reports-selected-reports-container-id = "attach-reports-selected-reports-container"
            data-attach-reports-search-case-input-id = "attach-reports-search-case-input"
            data-attach-reports-search-results-count-id = "attach-reports-search-results-count"
            data-attach-reports-search-results-container-id = "attach-reports-search-results-container"
            data-attach-reports-attach-reports-button-id = "attach-reports-attach-reports-button"            
            data-api-url-cases-search-get = "/api/cases-search/get/"
            data-api-url-report-attachments-post = "/api/report-attachments/post/"
        ></reports-list>
        <reports-footer
            data-pagination-ul-id="pagination-ul"
            data-prev-anchor-id="prev-anchor"
            data-next-anchor-id="next-anchor"
            data-number-of-pages="0"
        ></reports-footer>
    </main>
    <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
    <script type="module" src="../assets/js/module/reports/main-reports.js"></script>
</body>
</html>