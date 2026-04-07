<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Casos de riesgo ocupacionales</title>
    <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap-icons.css">
    <link rel="stylesheet" href="../assets/css/cases-analyst/style.css">
    <link rel="shortcut icon" sizes="64x64" href="../assets/icon/siviso.ico" type="image/x-icon">
</head>
<body>
    <custom-navbar
        data-navbar-mode="private"
        data-logout-button-id="logout-button"
        data-api-url-logout="/api/login/delete/"
    ></custom-navbar>
    <main class="cases-analyst-layout pt-5 mt-3 px-3 px-md-4">
        <cases-analyst-view-header
            data-cases-analyst-name-span-id="cases-analyst-name-span"
            data-api-url-user-info-get="/api/user/info/"
        ></cases-analyst-view-header>
        <cases-filter
            data-filter-collapse-id="cases-filter-collapse"
            data-start-date-filter-id="start-date-filter"
            data-end-date-filter-id="end-date-filter"
            data-risk-types-filter-name="risk-types-filter"
            data-urgency-level-filter-id="urgency-level-filter"
            data-case-status-filter-id="case-status-filter"
            data-api-url-risk-types-get="/api/risk-types/get/"
            data-api-url-urgency-levels-get="/api/urgency-levels/get/"
            data-api-url-case-status-get="/api/case-states/get/"
        ></cases-filter>
        <cases-list
            data-cases-rows-container-id="cases-rows-container"
            data-api-url-cases-get="/api/cases/get/"
            data-api-url-case-detail-get="/api/case-detail/get/"
            data-view-case-modal-id="viewCaseModal"
        ></cases-list>
        <cases-footer
            data-pagination-ul-id="pagination-ul"
            data-prev-anchor-id="prev-anchor"
            data-next-anchor-id="next-anchor"
            data-number-of-pages="0"
        ></cases-footer>
    </main>
    <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
    <script type="module" src="../assets/js/module/cases-analyst/main-cases-analyst.js"></script>
</body>
</html>