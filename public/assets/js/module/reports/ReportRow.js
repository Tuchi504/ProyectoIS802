/**
 * Clase que representa a un componente de fila de reporte anónimo.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/16
 * @date 2026/03/17
 */
class ReportRow extends HTMLElement {

    constructor() {
        super();
        this.reportId = null;
        this.reportDate = null;
        this.riskTypes = [];
        this.evidenceCount = null;
        this.reportState = null;
        this.viewReportButton = null;
        this.apiUrlReportEvidencesGet = null;
        this.caseCreatedHandler = null;
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.reportId = this.getAttribute("data-report-id");
        this.reportDate = this.getAttribute("data-report-date");
        this.riskTypes = this.getAttribute("data-report-risk-types").split(",");
        this.evidenceCount = this.getAttribute("data-report-evidence-count");
        this.reportState = this.getAttribute("data-report-state");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        this.innerHTML = `
<div id="report-row-${this.reportId}" class="report-row">
    <div class="report-cell report-id">
        <input type="checkbox" id="report-checkbox-${this.reportId}" class="report-checkbox">
        <i class="bi bi-hash text-primary"></i>
        <span>${this.reportId}</span>
    </div>
    <div class="report-cell report-date">
        <i class="bi bi-calendar-event text-secondary"></i>
        <span>${this.reportDate}</span>
    </div>
    <div class="report-cell report-risk-type d-flex gap-1 align-items-center flex-wrap">
        ${this.riskTypes.map(riskType => {
            return `<span class="badge badge-risk-type ${this.getRiskTypeBadge(riskType)}">${riskType}</span>`;
        }).join("")}
    </div>
    <div class="report-cell report-evidence">
        <i class="bi bi-paperclip text-secondary"></i>
        <span>${this.evidenceCount}</span>
    </div>
    <div class="report-cell report-status">
        <span class="badge badge-status ${this.getReportStateBadge(this.reportState)}"><i class="bi bi-circle-fill me-1"></i>${this.reportState}</span>
    </div>
    <div class="report-cell report-actions">
        <button class="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"><i class="bi bi-eye"></i> Ver</button>
    </div>
</div>
        `;

        this.caseCreatedHandler = (event) => {

            if (event.detail.reportsIds.includes(this.reportId)) {

                this.reportState = "Anexado a caso";
                const statusBadge = this.querySelector(`.badge-status`);
                if (statusBadge) {
                    statusBadge.className = `badge badge-status ${this.getReportStateBadge(this.reportState)}`;
                    statusBadge.innerHTML = `<i class="bi bi-circle-fill me-1"></i>${this.reportState}`;
                }
            }
        }

        document.addEventListener("case-created-successfully", this.caseCreatedHandler);

        this.viewReportButton = this.querySelector(`.report-actions button`);

        this.viewReportButton.addEventListener("click", async () => {

            const viewReportModal = document.createElement("view-report-modal");

            viewReportModal.setAttribute("data-modal-id", "view-report-modal");
            viewReportModal.setAttribute("data-modal-title-id", "view-report-modal-title");
            viewReportModal.setAttribute("data-description-textarea-id", "report-description-textarea");
            viewReportModal.setAttribute("data-evidences-container-id", "report-evidences-container");
            viewReportModal.setAttribute("data-advanced-info-accordion-id", "report-advanced-info-accordion");
            viewReportModal.setAttribute("data-advanced-info-collapse-id", "report-advanced-info-collapse");
            viewReportModal.setAttribute("data-risk-types-container-id", "report-risk-types-container");
            viewReportModal.setAttribute("data-user-location-paragraph-id", "user-location-paragraph");
            viewReportModal.setAttribute("data-reportant-user-agent-paragraph-id", "reportant-user-agent-paragraph");
            viewReportModal.setAttribute("data-discard-report-button-id", "discard-report-button-modal");
            viewReportModal.setAttribute("data-attach-case-button-id", "attach-case-button-modal");
            viewReportModal.setAttribute("data-create-case-button-id", "create-case-button-modal");
            viewReportModal.setAttribute("data-create-case-modal-id", "create-case-modal");
            viewReportModal.setAttribute("data-api-url-report-evidences-get", "/api/report-evidences/get/");

            document.body.appendChild(viewReportModal);

            const viewModalReportElement = viewReportModal.querySelector(`#${viewReportModal.modalId}`);
            const viewModalReportInstance = new bootstrap.Modal(viewModalReportElement);

            viewModalReportInstance.show();
            await viewReportModal.setModalInformation(this);

            //Banderas para saber si se está yendo a otro modal mientra se cierra la modal de ver reporte
            let isTransitioning = false;

            viewReportModal.addEventListener("hidden.bs.modal", () => {
                //Si no se está yendo a otra modal, se elimina la modal de ver reporte
                if (!isTransitioning) {
                    viewReportModal.remove();
                }
            });

            const createCaseButton = viewReportModal.querySelector(`#${viewReportModal.createCaseButtonId}`);

            createCaseButton.addEventListener("click", async () => {

                isTransitioning = true;

                viewModalReportInstance.hide();

                const createCaseModal = document.createElement("create-case-modal");

                createCaseModal.setAttribute("data-modal-id", "create-case-modal");
                createCaseModal.setAttribute("data-view-report-modal-id", "view-report-modal");
                createCaseModal.setAttribute("data-modal-title-id", "create-case-modal-title");
                createCaseModal.setAttribute("data-number-of-reports-span-id", "number-of-reports-span");
                createCaseModal.setAttribute("data-case-reports-ids-container-id", "case-reports-ids-container");
                createCaseModal.setAttribute("data-case-title-input-id", "case-title-input");
                createCaseModal.setAttribute("data-case-description-textarea-id", "case-description-textarea");
                createCaseModal.setAttribute("data-case-risk-types-select-id", "case-risk-types-select");
                createCaseModal.setAttribute("data-register-case-relation-button-id", "register-case-relation-button");
                createCaseModal.setAttribute("data-relation-types-select-id", "relation-types-select");
                createCaseModal.setAttribute("data-search-case-input-id", "search-case-input");
                createCaseModal.setAttribute("data-search-case-results-container-id", "search-case-results-container");
                createCaseModal.setAttribute("data-create-case-button-id", "create-case-button-form");
                createCaseModal.setAttribute("data-api-url-cases-get", "/api/case/get/");
                createCaseModal.setAttribute("data-api-url-risk-types-get", "/api/risk-types/get/");
                createCaseModal.setAttribute("data-api-url-case-types-relation-get", "/api/case-types-relation/get/");
                createCaseModal.setAttribute("data-api-url-cases-post", "/api/case/post/");

                document.body.appendChild(createCaseModal);

                const createCaseModalElement = createCaseModal.querySelector(`#${createCaseModal.modalId}`);
                const createCaseModalInstance = new bootstrap.Modal(createCaseModalElement);

                createCaseModalInstance.show();
                await createCaseModal.setModalInformation([this.getReportId()]);

                let isCaseCreated = false;

                const caseCreatedSuccessfullyListener = (event) => {

                    if (event.detail.reportsIds.includes(this.getReportId())) {

                        isCaseCreated = true;
                    }
                };

                document.addEventListener("case-created-successfully", caseCreatedSuccessfullyListener, { once: true });

                createCaseModal.addEventListener("hidden.bs.modal", async () => {
                    createCaseModal.remove();

                    document.removeEventListener("case-created-successfully", caseCreatedSuccessfullyListener);

                    isTransitioning = false;

                    viewModalReportInstance.show();

                    if (isCaseCreated) {
                        await viewReportModal.setModalInformation(this);
                    }
                });
            });
        });
    }

    disconnectedCallback() {

        document.removeEventListener("case-created-successfully", this.caseCreatedHandler);
    }

    /**
     * Método que obtiene el ID del reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/22
     * @date 2026/03/22
     * @returns {string} ID del reporte de la fila.
     */
    getReportId() {

        return this.reportId;
    }

    /**
     * Método que obtiene la clase del badge según el tipo de riesgo.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/21
     * @date 2026/03/21
     * @param {string} riskType Tipo de riesgo.
     * @returns {string} Clase del badge de riesgo.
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
     * Método que obtiene la clase del badge según el estado del reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/17
     * @date 2026/03/17
     * @param {string} reportState Estado del reporte.
     * @returns {string} Clase del badge que estiliza según el estado del reporte.
     */
    getReportStateBadge(reportState) {

        switch (reportState) {
            case "Nuevo":
                return "badge-new";
            case "Pendiente":
                return "badge-pending";
            case "Anexado a caso":
                return "badge-attached";
            case "Descartado":
                return "badge-discarded";
        }
    }

    /**
     * Método que obtiene el botón de ver reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/22
     * @date 2026/03/22
     * @returns {HTMLButtonElement} Botón de ver reporte.
     */
    getViewReportButton() {
        return this.viewReportButton;
    }
}

/**
 * Función  que registra el componente ReportRow en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/16
 * @date 2026/03/16
 */
const registerReportRow = () => {

    customElements.define("report-row", ReportRow);
}

export { registerReportRow };