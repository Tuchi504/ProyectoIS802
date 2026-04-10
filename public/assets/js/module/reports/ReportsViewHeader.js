/**
 * Clase que representa al header de la vista de reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/16
 * @date 2026/04/09
 */
class ReportsViewHeader extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.revisorNameSpanId = this.getAttribute("data-revisor-name-span-id");
        this.attachToCaseButtonId = this.getAttribute("data-attach-to-case-button-id");
        this.apiUrlUserInfoGet = this.getAttribute("data-api-url-user-info-get");
        this.apiUrlCasesSearchGet = this.getAttribute("data-api-url-cases-search-get");
        this.filterCollapseId = this.getAttribute("data-filter-collapse-id");
        this.startDateFilterId = this.getAttribute("data-start-date-filter-id");
        this.endDateFilterId = this.getAttribute("data-end-date-filter-id");
        this.riskTypesFilterName = this.getAttribute("data-risk-types-filter-name");
        this.reportStatusFilterId = this.getAttribute("data-report-status-filter-id");
        this.apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        this.apiUrlReportStatesGet = this.getAttribute("data-api-url-report-states-get");

        this.style.display = "contents";

        this.innerHTML = `
<div class="reports-header">
    <div class="d-flex align-items-center justify-content-between mb-2">
        <div>
            <h1 class="fw-bold mb-0 page-title">Bienvenido <span id="${this.revisorNameSpanId}"></span></h1>
            <span class="badge bg-primary bg-opacity-75">Revisor de reportes anónimos</span>
        </div>
    </div>
    <div class="toolbar mb-2">
        <button class="btn btn-outline-secondary btn-sm d-xxl-none" type="button" data-bs-toggle="collapse" data-bs-target="#${this.filterCollapseId}" aria-expanded="false" aria-controls="${this.filterCollapseId}">
            <i class="bi bi-funnel me-1"></i>Filtros<i class="bi bi-chevron-down ms-1 toolbar-chevron"></i>
        </button>
        <button id="${this.attachToCaseButtonId}" class="btn btn-primary btn-sm d-flex align-items-center gap-1" disabled>
            <i class="bi bi-link-45deg"></i>
            <span class="d-none d-sm-inline">Anexar a caso</span>
            <span class="d-sm-none">Anexar</span>
        </button>
    </div>
    <reports-filter
        data-filter-collapse-id = "${this.filterCollapseId}"
        data-start-date-filter-id = "${this.startDateFilterId}"
        data-end-date-filter-id = "${this.endDateFilterId}"
        data-risk-types-filter-name = "${this.riskTypesFilterName}"
        data-report-status-filter-id = "${this.reportStatusFilterId}"
        data-api-url-risk-types-get = "${this.apiUrlRiskTypesGet}"
        data-api-url-report-states-get = "${this.apiUrlReportStatesGet}"
    ></reports-filter>
</div>
        `;

        this.attachToCaseButton = this.querySelector(`#${this.attachToCaseButtonId}`);

        //Se dispara un evento para notificar que el componente de header de reportes ha sido renderizado
        document.dispatchEvent(new CustomEvent("reports-header-rendered", { bubbles: true, composed: true }));

    }

    /**
     * Método que retorna el botón de anexar a caso.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/08
     * @date 2026/04/08
     * @returns {HTMLButtonElement} Botón de anexar a caso.
     */
    getAttachToCaseButton() {
        return this.attachToCaseButton;
    }
}

/**
 * Función que registra el componente ReportsViewHeader en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/16
 * @date 2026/03/21
 */
const registerReportsViewHeader = () => {

    customElements.define("reports-header", ReportsViewHeader);
}

export { registerReportsViewHeader };