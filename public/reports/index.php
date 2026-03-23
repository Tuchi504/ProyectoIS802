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
    <nav class="navbar navbar-expand-xl bg-black fixed-top shadow-sm">
        <div class="container-fluid">
            <a class="navbar-brand text-white fw-bold d-flex align-items-center gap-2" href="/home">
                <img src="/assets/img/siviso128-128.png" alt="SIVISO Logo" width="30" height="30" class="rounded">
                SIVISO
            </a>
            <button class="navbar-toggler navbar-dark" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                <div class="navbar-nav me-auto">
                    <a class="nav-link text-white" href="../dashboard">Dashboard</a>
                    <a class="nav-link text-white" href="../reports">Reportes anónimos</a>
                    <a class="nav-link text-white" href="../risk-cases">Casos de riesgos ocupacionales</a>
                    <a class="nav-link text-white" href="../users">Administrar usuarios</a>
                </div>
                <div class="navbar-nav ms-auto mt-2 mt-lg-0 gap-3">
                    <a class="btn btn-primary btn-sm px-4" href="#" data-external="true">Ver perfil</a>
                    <a class="btn btn-primary btn-sm px-4" href="#" data-external="true">Cerrar sesión</a>
                </div>
            </div>
        </div>
    </nav>
    <main class="reports-layout pt-5 mt-3 px-3 px-md-4">
        <reports-header
            data-revisor-name-span-id = "revisor-name-span"
            data-create-case-button-id = "create-case-button"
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
            data-pagination-ul-id="pagination-ul"
            data-prev-anchor-id="prev-anchor"
            data-next-anchor-id="next-anchor"
        ></reports-list>
        <view-report-modal
            data-modal-id="view-report-modal"
            data-modal-title-id="view-report-modal-title"
            data-report-description-textarea-id="report-description-textarea"
            data-report-evidences-container-id="report-evidences-container"
            data-report-advanced-info-accordion-id="report-advanced-info-accordion"
            data-report-advanced-info-collapse-id="report-advanced-info-collapse"
            data-report-risk-types-container-id="report-risk-types-container"
            data-user-location-paragraph-id="user-location-paragraph"
            data-reportant-user-agent-paragraph-id="reportant-user-agent-paragraph"
            data-discard-report-button-id="discard-report-button-modal"
            data-append-case-button-id="append-case-button-modal"
            data-create-case-button-id="create-case-button-modal"
            data-api-url-report-evidences-get="/api/report-evidences/get/"
        ></view-report-modal>
    </main>
    <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
    <script type="module" src="../assets/js/module/reports/main-reports.js"></script>
</body>
</html>