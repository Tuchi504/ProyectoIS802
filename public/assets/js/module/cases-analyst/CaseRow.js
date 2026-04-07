/**
 * Clase que representa una fila de caso.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
class CaseRow extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.caseId = this.getAttribute("data-case-id");
        this.caseDate = this.getAttribute("data-case-date");
        this.caseTitle = this.getAttribute("data-case-title");
        this.caseUrgencyLevel = this.getAttribute("data-case-urgency-level");
        this.caseRiskType = this.getAttribute("data-case-risk-type");
        this.caseState = this.getAttribute("data-case-state");
        this.caseReportsCount = this.getAttribute("data-case-reports-count");
        this.apiUrlCaseDetailGet = this.getAttribute("data-api-url-case-detail-get");
        this.viewCaseModalId = this.getAttribute("data-view-case-modal-id");

        this.style.display = "contents";
        
        this.innerHTML = `
<div class="case-row" id="case-row-${this.caseId}">
    <div class="case-cell case-id">
        <i class="bi bi-hash text-primary"></i>
        <span>${this.caseId}</span>
    </div>
    <div class="case-cell case-title">
        <i class="bi bi-file-earmark-text text-secondary"></i>
        <span class="text-truncate" title="${this.caseTitle}">${this.caseTitle}</span>
    </div>
    <div class="case-cell case-urgency-level">
    <i class="bi ${this.getUrgencyLevelIcon()}"></i>
    <span>${this.caseUrgencyLevel}</span>
    </div>
    <div class="case-cell case-risk-type">
        <span class="badge badge-risk-type ${this.getRiskTypeBadge(this.caseRiskType)}">${this.caseRiskType}</span>
    </div>
    <div class="case-cell case-reports-count">
        <i class="bi bi-file-earmark-text text-secondary"></i>
        <span>${this.caseReportsCount}</span>
    </div>
    <div class="case-cell case-state">
        <span class="badge badge-status ${this.getCaseStateBadge(this.caseState)}"><i class="bi bi-circle-fill me-1"></i>${this.caseState}</span>
    </div>
    <div class="case-cell case-actions">
        <button id="view-case-button-${this.caseId}" class="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"><i class="bi bi-eye"></i> Ver</button>
    </div>
</div>
        `;

        this.viewCaseButton = this.querySelector(`#view-case-button-${this.caseId}`);
        this.viewCaseButton.addEventListener("click", this.openCaseModal.bind(this, this.caseId));
    }

    /**
     * Obtiene la clase del ícono de Bootstrap según el nivel de urgencia.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {string} Clase del ícono de Bootstrap según el nivel de urgencia.
     */
    getUrgencyLevelIcon() {
        switch (this.caseUrgencyLevel) {
            case "Bajo":
                return "bi-arrow-down-circle-fill text-success";
            case "Medio":
                return "bi-arrow-right-circle-fill text-warning";
            case "Alto":
                return "bi-arrow-up-circle-fill text-danger";
        }
    }

    /**
     * Método que obtiene la clase del badge según el tipo de riesgo.
     * Método copiado de la clase ReportRow
     * Se piensa refactorizar para que sea genérico y se pueda usar en ambas clases.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/21
     * @date 2026/04/021
     * @param {string} riskType Tipo de riesgo.
     * @returns {string} Clase del badge según el tipo de riesgo.
     */
    getRiskTypeBadge(riskType) {

        switch (riskType) {
            case "Mecánico":
                return "badge-risk-mecanico";
            case "Por incendio":
                return "badge-risk-incendio";
            case "Químico":
                return "badge-risk-quimico";
            case "Locativo":
                return "badge-risk-locativo";
            case "Por ruido":
                return "badge-risk-ruido";
            case "Por iluminación":
                return "badge-risk-iluminacion";
            case "Ergonómico":
                return "badge-risk-ergonomico";
        }
    }

    /**
     * Método que obtiene la clase del badge según el estado del caso.
     * Método copiado de la clase CreateCaseModal.
     * Se piensa refactorizar para que sea genérico y se pueda usar en ambas clases.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/30
     * @date 2026/04/30
     * @param {string} state Estado del caso.
     * @returns {string} Clase del badge según el estado del caso.
     */
    getCaseStateBadge(state) {
        switch (state) {
            case "Nuevo":
                return "badge-new";
            case "Abierto":
                return "badge-open";
            case "En proceso":
                return "badge-in-process";
            case "Solucionado":
                return "badge-fixed";
            case "Anulado":
                return "badge-canceled";
            default:
                return "bg-secondary";
        }
    }

    async openCaseModal() {

        this.viewCaseButton.disabled = true;

        const viewCaseModal = document.createElement("view-case-modal");
        viewCaseModal.setAttribute("data-modal-id", this.viewCaseModalId);
        viewCaseModal.setAttribute("data-modal-title-id", "view-case-modal-title");
        viewCaseModal.setAttribute("data-case-in-review-alert-id", "case-in-review-alert");
        viewCaseModal.setAttribute("data-case-in-review-alert-message-id", "case-in-review-alert-message");
        viewCaseModal.setAttribute("data-case-urgency-badge-id", "case-urgency-badge");
        viewCaseModal.setAttribute("data-case-risk-type-badge-id", "case-risk-type-badge");
        viewCaseModal.setAttribute("data-case-state-badge-id", "case-state-badge");
        document.body.appendChild(viewCaseModal);

        await viewCaseModal.setModalInformation(this);

        const viewCaseModalElement = document.querySelector(`#${this.viewCaseModalId}`);
        const viewCaseModalInstance = new bootstrap.Modal(viewCaseModalElement);
        viewCaseModalInstance.show();

        this.viewCaseButton.disabled = false;
    }
}

/**
 * Función que registra el componente CaseRow en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
const registerCaseRow = () => {

    customElements.define("case-row", CaseRow);
};

export { registerCaseRow };