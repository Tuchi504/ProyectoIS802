import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import { getRiskTypeBadge } from "../utils/row-styler.js";

/**
 * Clase que representa al contenido de la pestaña o tab de los reportes asociados a un caso.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/07
 * @date 2026/04/08
 */
class CaseReportsTab extends HTMLElement {

    constructor() {
        super();
        this.reportsCount = 0;
        this.caseReportsListContainerId = null;
    }

    /**
     * Método que se ejecuta cuando el custom element es insertado en el DOM.
     */
    connectedCallback() {

        this.caseReportsListContainerId = this.getAttribute("data-case-reports-list-container-id");
        this.viewReportReadonlyOffcanvasId = this.getAttribute("data-view-report-readonly-offcanvas-id");

        this.detachReportModalId = this.getAttribute("data-detach-report-modal-id");
        this.detachReportModalTitleText = this.getAttribute("data-detach-report-modal-title-text");
        this.detachReportJustificationTextareaId = this.getAttribute("data-detach-report-justification-textarea-id");
        this.detachReportEvidencesContainerId = this.getAttribute("data-detach-report-evidences-container-id");
        this.detachReportFileInputId = this.getAttribute("data-detach-report-file-input-id");
        this.detachReportImageInputId = this.getAttribute("data-detach-report-image-input-id");
        this.detachReportVideoInputId = this.getAttribute("data-detach-report-video-input-id");
        this.detachReportDiscardButtonId = this.getAttribute("data-detach-report-discard-button-id");
        this.apiUrlDetachReportPost = this.getAttribute("data-api-url-detach-report-post");

        this.style.display = "contents";

        this.innerHTML = `
<div class="mb-4">
    <h5 class="fw-bold mb-3 border-bottom pb-2 text-dark">Reportes asociados a este caso</h5>
    <p class="text-muted">A continuación se muestran los reportes que respaldan este caso.</p>
</div>
<div class="list-group list-group-flush border rounded shadow-sm bg-white" id="${this.caseReportsListContainerId}">
</div>
        `;

        document.addEventListener("report-detached", (event) => {
            this.reportsCount = this.reportsCount - 1;
            const detachedReportId = event.detail.reportId;
            const reportOriginCaseId = event.detail.caseId;

            const reportListItemToRemove = this.querySelector(`#list-item-${reportOriginCaseId}-${detachedReportId}`);
            reportListItemToRemove.remove();
        });
    }

    /**
     * Método que se encarga de renderizar list items de Bootstrap de modo que se pueda visualizar infomación básica de cada reporte asociado al caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {number} caseId Identificador único del caso.
     * @param {string} caseState Estado actual del caso.
     * @param {object} reportInformation Información del reporte.
     * @returns {string} El HTML del list item de Bootstrap con la información del reporte.
     */
    createCaseReportsList(caseId, caseState, reportInformation) {
        return `
<div id="list-item-${caseId}-${reportInformation.reportId}" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3">
    <div class="flex-grow-1 overflow-hidden me-3">
        <div class="d-flex justify-content-between mb-1">
            <h6 class="mb-1 fw-bold text-dark text-truncate">Reporte #${reportInformation.reportId} - <span class="text-muted fw-normal">${convertUTCToHondurasTime(reportInformation.createdAt)}</span></h6>
        </div>
        <p class="mb-2 text-truncate text-secondary">${reportInformation.description}</p>
        <div class="d-flex flex-wrap gap-1">
            ${Array.from(reportInformation.risksTypes).map(riskType => {
                let riskTypeSpanHTML = `<span class="badge ${getRiskTypeBadge(riskType)}">${riskType}</span>`;
                return riskTypeSpanHTML;
            }).join("")}
        </div>
    </div>
    <div class="flex-shrink-0">
        <button data-report-id="${reportInformation.reportId}" data-bs-toggle="offcanvas" data-bs-target="#report-offcanvas" class="view-report-button btn btn-outline-primary btn-sm view-report-btn shadow-sm">Ver Evidencias</button>
        ${caseState !== "Solucionado" || this.reportsCount > 1 ? `<button data-case-id="${caseId}" data-report-id="${reportInformation.reportId}" class="detach-report-button btn btn-danger btn-sm detach-report-btn shadow-sm">Desvincular</button>` : ``}
    </div>
</div>
`;
    }       

    /**
     * Método que se encarga de establecer el contenido de la pestaña de los reportes asociados al caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {object} caseReportsData Datos del caso con sus reportes.
     * @param {HTMLElement} viewCaseModal Elemento HTML customizado que es la modal que contiene a todas las pestañas con la información de los casos.
     */
    setContent(caseReportsData, viewCaseModal) {
        
        const caseReportsListContainer = this.querySelector(`#${this.caseReportsListContainerId}`);
        const viewReportReadonlyOffcanvas = viewCaseModal.querySelector(`#${this.viewReportReadonlyOffcanvasId}`);

        caseReportsListContainer.innerHTML = "";

        const caseId = caseReportsData.caseId;
        const caseState = caseReportsData.caseState;
        const caseReports = caseReportsData.caseReports;

        this.reportsCount = caseReports.length;
        
        caseReports.forEach(reportInformation => {
            caseReportsListContainer.innerHTML += this.createCaseReportsList(caseId, caseState, reportInformation);
        });

        const viewReportButtons = this.querySelectorAll(".view-report-button");
        viewReportButtons.forEach(button => {
            button.addEventListener("click", () => {
                const reportId = button.getAttribute("data-report-id");
                viewReportReadonlyOffcanvas.setContent(reportId);
            });
        });

        const detachReportButtons = this.querySelectorAll(".detach-report-button");
        detachReportButtons.forEach(button => {
            if (this.reportsCount <= 1 || caseState === "Solucionado") {
                button.classList.add("d-none");
            }
            button.addEventListener("click", () => {

                const viewCaseModalElement = viewCaseModal.querySelector(`#${viewCaseModal.modalId}`);
                const viewCaseModalInstance = bootstrap.Modal.getInstance(viewCaseModalElement);

                const caseId = button.getAttribute("data-case-id");
                const reportId = button.getAttribute("data-report-id");

                const detachReportModal = document.createElement("discard-resource-modal");
                detachReportModal.setAttribute("data-modal-id", this.detachReportModalId);
                detachReportModal.setAttribute("data-modal-title-text", `Desviculación de reporte #${reportId} del caso #${caseId}`);
                detachReportModal.setAttribute("data-justification-textarea-id", this.detachReportJustificationTextareaId);
                detachReportModal.setAttribute("data-evidences-container-id", this.detachReportEvidencesContainerId);
                detachReportModal.setAttribute("data-file-input-id", this.detachReportFileInputId);
                detachReportModal.setAttribute("data-image-input-id", this.detachReportImageInputId);
                detachReportModal.setAttribute("data-video-input-id", this.detachReportVideoInputId);
                detachReportModal.setAttribute("data-discard-button-id", this.detachReportDiscardButtonId);
                detachReportModal.setAttribute("data-resource-to-discard", "report");
                detachReportModal.setAttribute("data-resource-origin-id", caseId);
                detachReportModal.setAttribute("data-resource-id", reportId);
                detachReportModal.setAttribute("data-api-url-discard-resource", this.apiUrlDetachReportPost);

                viewCaseModal.isDetachingReport = true;

                viewCaseModal.addEventListener("hidden.bs.modal", () => {
                    
                    document.body.appendChild(detachReportModal);
                    
                    const detachReportModalElement = detachReportModal.querySelector(`#${this.detachReportModalId}`);

                    const detachReportModalInstance = new bootstrap.Modal(detachReportModalElement);
                    
                    detachReportModalInstance.show();
                }, { once: true });
                
                viewCaseModalInstance.hide();

                detachReportModal.addEventListener("hidden.bs.modal", () => {

                    viewCaseModal.isDetachingReport = false;

                    detachReportModal.remove();

                    viewCaseModalInstance.show();
                });
            });
        });
    }

    /**
     * Método que se encarga de limpiar el contenido de la pestaña de los reportes asociados al caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     */
    reset() {
        const caseReportsListContainer = this.querySelector(`#${this.caseReportsListContainerId}`);
        caseReportsListContainer.innerHTML = "";
    }
}

/**
 * Función que se encarga de registra el elemento customizado en el DOM.
 */
const registerCaseReportsTab = () => {
    customElements.define("case-reports-tab", CaseReportsTab);
}

export { registerCaseReportsTab };