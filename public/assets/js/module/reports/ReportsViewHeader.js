/**
 * Clase que representa al header de la vista de reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/16
 * @date 2026/03/17
 */
class ReportsViewHeader extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        const revisorNameSpanId = this.getAttribute("data-revisor-name-span-id");
        const createCaseButtonId = this.getAttribute("data-create-case-button-id");
        const attachToCaseButtonId = this.getAttribute("data-attach-to-case-button-id");
        const apiUrlUserInfoGet = this.getAttribute("data-api-url-user-info-get");
        const filterCollapseId = this.getAttribute("data-filter-collapse-id");
        const startDateFilterId = this.getAttribute("data-start-date-filter-id");
        const endDateFilterId = this.getAttribute("data-end-date-filter-id");
        const riskTypeFilterId = this.getAttribute("data-risk-type-filter-id");
        const statusFilterId = this.getAttribute("data-status-filter-id");
        const apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        const apiUrlReportStatesGet = this.getAttribute("data-api-url-report-states-get");

        this.outerHTML = `
<div class="reports-header">
    <div class="d-flex align-items-center justify-content-between mb-2">
        <div>
            <h1 class="fw-bold mb-0 page-title">Bienvenido <span id="${revisorNameSpanId}"></span></h1>
            <span class="badge bg-primary bg-opacity-75">Revisor de reportes anónimos</span>
        </div>
    </div>
    <div class="toolbar mb-2">
        <button class="btn btn-outline-secondary btn-sm d-md-none" type="button" data-bs-toggle="collapse" data-bs-target="#${filterCollapseId}" aria-expanded="false" aria-controls="${filterCollapseId}">
            <i class="bi bi-funnel me-1"></i>Filtros<i class="bi bi-chevron-down ms-1 toolbar-chevron"></i>
        </button>
        <button id="${createCaseButtonId}" class="btn btn-primary btn-sm d-flex align-items-center gap-1">
            <i class="bi bi-folder-plus"></i>
            <span class="d-none d-sm-inline">Crear caso</span>
            <span class="d-sm-none">Crear</span>
        </button>
        <button id="${attachToCaseButtonId}" class="btn btn-outline-primary btn-sm d-flex align-items-center gap-1">
            <i class="bi bi-link-45deg"></i>
            <span class="d-none d-sm-inline">Anexar a caso</span>
            <span class="d-sm-none">Anexar</span>
        </button>
    </div>
    <reports-filter
        data-filter-collapse-id = "${filterCollapseId}"
        data-start-date-filter-id = "${startDateFilterId}"
        data-end-date-filter-id = "${endDateFilterId}"
        data-risk-type-filter-id = "${riskTypeFilterId}"
        data-status-filter-id = "${statusFilterId}"
        data-api-url-risk-types-get = "${apiUrlRiskTypesGet}"
        data-api-url-report-states-get = "${apiUrlReportStatesGet}"
    ></reports-filter>
</div>
        `;
    }
}

/**
 * Función que registra el componente ReportsViewHeader en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/16
 * @date 2026/03/17
 * @returns {Promise<Array<HTMLElement>>} Array de elementos del header.
 */
const registerReportsViewHeader = async () => {

    customElements.define("reports-header", ReportsViewHeader);
    await customElements.whenDefined("reports-header");

    const createCaseButton = document.querySelector("#create-case-button");
    const attachToCaseButton = document.querySelector("#attach-to-case-button");
    const startDateFilter = document.querySelector("#start-date-filter");
    const endDateFilter = document.querySelector("#end-date-filter");
    const riskTypeFilter = document.querySelector("#risk-type-filter");
    const statusFilter = document.querySelector("#status-filter");

    return [createCaseButton, attachToCaseButton, startDateFilter, endDateFilter, riskTypeFilter, statusFilter];
}

export { registerReportsViewHeader };