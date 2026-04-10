import { getCaseStateBadge, getRiskTypeBadge, getUrgencyLevelIcon } from "../utils/row-styler.js";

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
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");
        this.apiUrlUnlockCasePost = this.getAttribute("data-api-url-unlock-case-post");
        this.apiUrlAssignCaseToMePut = this.getAttribute("data-api-url-assign-case-to-me-put");
        this.apiUrlAddCaseNotePost = this.getAttribute("data-api-url-add-case-note-post");
        this.apiUrlCaseSolutionPost = this.getAttribute("data-api-url-case-solution-post");
        this.apiUrlDetachReportPost = this.getAttribute("data-api-url-detach-report-post");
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
    <i class="bi ${getUrgencyLevelIcon(this.caseUrgencyLevel)}"></i>
    <span>${this.caseUrgencyLevel}</span>
    </div>
    <div class="case-cell case-risk-type">
        <span class="badge badge-risk-type ${getRiskTypeBadge(this.caseRiskType)}">${this.caseRiskType}</span>
    </div>
    <div class="case-cell case-reports-count">
        <i class="bi bi-file-earmark-text text-secondary"></i>
        <span>${this.caseReportsCount}</span>
    </div>
    <div class="case-cell case-state">
        <span class="badge badge-status ${getCaseStateBadge(this.caseState)}"><i class="bi bi-circle-fill me-1"></i>${this.caseState}</span>
    </div>
    <div class="case-cell case-actions">
        <button id="view-case-button-${this.caseId}" class="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"><i class="bi bi-eye"></i> Ver</button>
    </div>
</div>
        `;

        this.viewCaseButton = this.querySelector(`#view-case-button-${this.caseId}`);
        this.viewCaseButton.addEventListener("click", this.openCaseModal.bind(this, this.caseId));

        document.addEventListener("case-assigned-to-me", (event) => {
            const caseId = event.detail.caseId;
            if (caseId == this.caseId) {
                this.caseState = "En proceso";
                const caseStateSpan = this.querySelector(".badge.badge-status");
                caseStateSpan.innerHTML = `<i class="bi bi-circle-fill me-1"></i>${this.caseState}`;
                caseStateSpan.className = `badge badge-status ${getCaseStateBadge(this.caseState)}`;
            }
        });

        document.addEventListener("case-solution-registered", (event) => {
            const caseId = event.detail.caseId;
            if (caseId == this.caseId) {
                this.caseState = "Solucionado";
                const caseStateSpan = this.querySelector(".badge.badge-status");
                caseStateSpan.innerHTML = `<i class="bi bi-circle-fill me-1"></i>${this.caseState}`;
                caseStateSpan.className = `badge badge-status ${getCaseStateBadge(this.caseState)}`;
            }
        });

        document.addEventListener("report-detached", (event) => {
            const reportOriginCaseId = event.detail.caseId;

            if (this.caseId == reportOriginCaseId) {
                //Es este caseRow que debemos actualizar
                const reportsCountSpan = this.querySelector("div.case-cell.case-reports-count span");

                const reportsCount = parseInt(reportsCountSpan.textContent);

                reportsCountSpan.textContent = `${reportsCount - 1}`;
            }
        });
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
        //Atributos generales de la ventana modal
        viewCaseModal.setAttribute("data-modal-id", this.viewCaseModalId);
        viewCaseModal.setAttribute("data-modal-title-id", "view-case-modal-title");
        viewCaseModal.setAttribute("data-case-in-review-alert-id", "case-in-review-alert");
        viewCaseModal.setAttribute("data-case-urgency-badge-id", "case-urgency-badge");
        viewCaseModal.setAttribute("data-case-risk-type-badge-id", "case-risk-type-badge");
        viewCaseModal.setAttribute("data-case-state-badge-id", "case-state-badge");
        viewCaseModal.setAttribute("data-api-url-case-detail-get", this.apiUrlCaseDetailGet);
        viewCaseModal.setAttribute("data-api-url-unlock-case-post", this.apiUrlUnlockCasePost);
        viewCaseModal.setAttribute("data-view-report-readonly-offcanvas-id", "view-report-readonly-offcanvas");

        //Atributos de la pestaña de información general del caso
        viewCaseModal.setAttribute("data-case-general-info-tab-content-id", "case-general-info-tab-content");
        viewCaseModal.setAttribute("data-case-description-text-id", "case-description-text");
        viewCaseModal.setAttribute("data-case-created-at-text-id", "case-created-at-text");
        viewCaseModal.setAttribute("data-case-created-by-text-id", "case-created-by-text");
        viewCaseModal.setAttribute("data-assignment-container-id", "assignment-container");
        viewCaseModal.setAttribute("data-assign-me-button-id", "assign-me-button");
        viewCaseModal.setAttribute("data-api-url-assign-case-to-me-put", this.apiUrlAssignCaseToMePut);

        //Atributos de la pestaña de reportes asociados
        viewCaseModal.setAttribute("data-case-reports-tab-content-id", "case-reports-tab-content");
        viewCaseModal.setAttribute("data-case-reports-list-container-id", "case-reports-list-container");

        viewCaseModal.setAttribute("data-detach-report-modal-id", "detach-report-modal");
        viewCaseModal.setAttribute("data-detach-report-modal-title-text", "Desvinculación de reporte de caso");
        viewCaseModal.setAttribute("data-detach-report-justification-textarea-id", "detach-report-justification-textarea");
        viewCaseModal.setAttribute("data-detach-report-evidences-container-id", "detach-report-evidences-container");
        viewCaseModal.setAttribute("data-detach-report-file-input-id", "detach-report-file-input");
        viewCaseModal.setAttribute("data-detach-report-image-input-id", "detach-report-image-input");
        viewCaseModal.setAttribute("data-detach-report-video-input-id", "detach-report-video-input");
        viewCaseModal.setAttribute("data-detach-report-discard-button-id", "detach-report-discard-button");
        viewCaseModal.setAttribute("data-api-url-detach-report-post", this.apiUrlDetachReportPost);

        //Atributos de la pestaña de casos relacionados
        viewCaseModal.setAttribute("data-case-relations-tab-content-id", "case-relations-tab-content");
        viewCaseModal.setAttribute("data-parent-case-container-id", "parent-case-container");
        viewCaseModal.setAttribute("data-children-cases-container-id", "children-cases-container");

        //Atributos de la pestaña de notas
        viewCaseModal.setAttribute("data-case-notes-tab-content-id", "case-notes-tab-content");
        viewCaseModal.setAttribute("data-case-notes-container-id", "case-notes-container");
        viewCaseModal.setAttribute("data-case-notes-alert-id", "case-notes-alert");
        viewCaseModal.setAttribute("data-new-case-note-textarea-id", "new-case-note-textarea");
        viewCaseModal.setAttribute("data-api-url-add-case-note-post", this.apiUrlAddCaseNotePost);
        viewCaseModal.setAttribute("data-submit-note-button-id", "submit-note-button");

        //Atributos de la pestaña de solución del caso
        viewCaseModal.setAttribute("data-case-solution-tab-content-id", "case-solution-tab-content");
        viewCaseModal.setAttribute("data-solution-success-view-container-id", "solution-success-view-container");
        viewCaseModal.setAttribute("data-case-solution-date-span-id", "case-solution-date-span");
        viewCaseModal.setAttribute("data-case-solution-user-span-id", "case-solution-user-span");
        viewCaseModal.setAttribute("data-solution-description-text-id", "solution-description-text");
        viewCaseModal.setAttribute("data-solution-evidences-count-span-id", "solution-evidences-count-span");
        viewCaseModal.setAttribute("data-solution-evidences-container-id", "solution-evidences-container");
        viewCaseModal.setAttribute("data-case-not-assigned-to-me-alert-id", "case-not-assigned-to-me-alert");
        viewCaseModal.setAttribute("data-solution-alert-id", "solution-alert");
        viewCaseModal.setAttribute("data-solution-form-view-id", "solution-form-view");
        viewCaseModal.setAttribute("data-solution-description-textarea-id", "solution-description-textarea");
        viewCaseModal.setAttribute("data-uploaded-solution-evidences-container-id", "uploaded-solution-evidences-container");
        viewCaseModal.setAttribute("data-file-input-id", "file-input");
        viewCaseModal.setAttribute("data-image-input-id", "image-input");
        viewCaseModal.setAttribute("data-video-input-id", "video-input");
        viewCaseModal.setAttribute("data-audio-input-id", "audio-input");
        viewCaseModal.setAttribute("data-register-case-solution-button-id", "register-case-solution-button");
        viewCaseModal.setAttribute("data-api-url-case-solution-post", this.apiUrlCaseSolutionPost);

        //Atributos del offcanvas de ver un reporte
        viewCaseModal.setAttribute("data-report-id-span-id", "report-id-span");
        viewCaseModal.setAttribute("data-created-at-text-id", "created-at-text");
        viewCaseModal.setAttribute("data-risk-types-container-id", "risk-types-container");
        viewCaseModal.setAttribute("data-description-text-id", "description-text");
        viewCaseModal.setAttribute("data-advanced-info-accordion-id", "advanced-info-accordion");
        viewCaseModal.setAttribute("data-advanced-info-collapse-id", "advanced-info-collapse");
        viewCaseModal.setAttribute("data-user-location-paragraph-id", "user-location-paragraph");
        viewCaseModal.setAttribute("data-reportant-user-agent-paragraph-id", "reportant-user-agent-paragraph");
        viewCaseModal.setAttribute("data-report-evidences-container-id", "report-evidences-container");
        viewCaseModal.setAttribute("data-api-url-report-evidences-get", this.apiUrlReportEvidencesGet);

        document.body.appendChild(viewCaseModal);

        await viewCaseModal.setModalInformation(this.caseId);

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