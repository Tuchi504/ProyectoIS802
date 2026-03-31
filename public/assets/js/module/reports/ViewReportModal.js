import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import Report from "./Report.js";

/**
 * Clase que representa una modal para ver la información de un reporte.
 * @author jesus.zepeda@unah.edu.hn
 * @version 3.0
 * @since 2026/03/24
 * @date 2026/03/30
 */
class ViewReportModal extends HTMLElement {

    constructor() {

        super();
        this.modalId = null;
        this.modalTitleId = null;
        this.descriptionTextareaId = null;
        this.evidencesContainerId = null;
        this.advancedInfoAccordionId = null;
        this.advancedInfoCollapseId = null;
        this.riskTypesContainerId  = null;
        this.userLocationParagraphId = null;
        this.reportantUserAgentParagraphId = null;
        this.discardReportButtonId = null;
        this.attachCaseButtonId = null;
        this.createCaseButtonId = null;
        this.createCaseModalId = null;

        this.report = null;
        this.reportRow = null;
        this.apiUrlReportEvidencesGet = null;
    }

    /**
     * Método que se ejecuta cuando el componente es insertado en el DOM.
     */
    async connectedCallback() {

        this.modalId = this.getAttribute("data-modal-id");

        this.modalTitleId = this.getAttribute("data-modal-title-id");
        this.reportInReviewAlertId = this.getAttribute("data-report-in-review-alert-id");
        this.descriptionTextareaId = this.getAttribute("data-description-textarea-id");
        this.evidencesContainerId = this.getAttribute("data-evidences-container-id");
        this.advancedInfoAccordionId = this.getAttribute("data-advanced-info-accordion-id");
        this.advancedInfoCollapseId = this.getAttribute("data-advanced-info-collapse-id");
        this.riskTypesContainerId = this.getAttribute("data-risk-types-container-id");
        this.userLocationParagraphId = this.getAttribute("data-user-location-paragraph-id");
        this.reportantUserAgentParagraphId = this.getAttribute("data-reportant-user-agent-paragraph-id");
        this.discardReportButtonId = this.getAttribute("data-discard-report-button-id");
        this.attachToCaseButtonId = this.getAttribute("data-attach-case-button-id");
        this.createCaseButtonId = this.getAttribute("data-create-case-button-id");
        this.createCaseModalId = this.getAttribute("data-create-case-modal-id");

        this.reportRow = null;
        this.discardEvidenceButtonsInformation = [];
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");
        this.apiUrlUnlockReport = this.getAttribute("data-api-url-unlock-report");

        this.innerHTML = `
<div class="modal fade" id="${this.modalId}" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div class="modal-content">
        <div class="modal-header">
            <h5 id="${this.modalTitleId}" class="modal-title d-flex align-items-center flex-wrap gap-2 text-dark"></h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
            <div class="row">
                <div class="col-12 mb-3 d-none" id="${this.reportInReviewAlertId}">
                </div>
                <div class="col-12 mb-3">
                    <label class="form-label fw-bold">Tipos de riesgo reportados:</label>
                    <div id="${this.riskTypesContainerId}" class="d-flex flex-wrap gap-2"></div>
                </div>
                <div class="col-12 mb-3">
                    <label class="form-label fw-bold">Descripción:</label>
                    <p id="${this.descriptionTextareaId}" class="mb-0 report-description-text text-dark"></p>
                </div>
                <div class="col-12 mb-3">
                    <label class="form-label fw-bold">Evidencias adjuntas:</label>
                    <div id="${this.evidencesContainerId}" class="row g-3 justify-content-center"></div>
                </div>
            </div>
            <div class="accordion accordion-flush border rounded overflow-hidden mt-3" id="${this.advancedInfoAccordionId}">
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button collapsed bg-white text-dark py-3" type="button" data-bs-toggle="collapse" data-bs-target="#${this.advancedInfoCollapseId}" aria-expanded="false">
                            Detalles adicionales del reporte
                        </button>
                    </h2>
                    <div id="${this.advancedInfoCollapseId}" class="accordion-collapse collapse" data-bs-parent="#${this.advancedInfoAccordionId}">
                        <div class="accordion-body bg-light border-top">
                            <div class="mb-3">
                                <strong class="d-block mb-1 text-dark">Ubicación del reportante (Latitud, Longitud):</strong>
                                <p id="${this.userLocationParagraphId}" class="mb-0 text-break text-dark"></p>
                            </div>
                            <div>
                                <strong class="d-block mb-1 text-dark">Información del dispositivo:</strong>
                                <p id="${this.reportantUserAgentParagraphId}" class="mb-0 text-break text-dark"></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-footer d-flex justify-content-between flex-wrap gap-2">
            <div class="d-flex gap-2 flex-wrap">
                <button type="button" class="btn btn-outline-danger" id="${this.discardReportButtonId}">Descartar reporte</button>
            </div>
            <div class="d-flex gap-2 flex-wrap">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-outline-primary" id="${this.attachToCaseButtonId}">Anexar a caso</button>
                <button type="button" class="btn btn-primary" id="${this.createCaseButtonId}">Crear caso</button>
            </div>
        </div>
        </div>
    </div>
</div>
        `;
    }

    /**
     * Método que establece la información del reporte en ventana modal.
     * @author jesus.zepeda@unah.edu.hn
     * @version 3.0
     * @since 2026/03/21
     * @date 2026/03/30
     * @param {string} apiUrlReportGet URL de la api del backend para obtener la información del reporte
     */
    async setReportInformation(apiUrlReportGet) {
        
        try {
            const response = await fetch(apiUrlReportGet);

            if (!response.ok) {
                throw new Error(`Error al obtener el reporte: ${response.status}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al obtener el reporte: ${responseData.message}`);
            }

            const data = responseData.data;

            this.report = new Report();
            this.report.setId(data.id);
            this.report.setCreatedDate(convertUTCToHondurasTime(data.createdDate));
            this.report.setDescription(data.description);
            this.report.setReportantUserAgent(data.userAgent);
            this.report.setLatitude(data.latitude);
            this.report.setLongitude(data.longitude);
            this.report.setRiskTypes(data.riskTypes.split(","));
            this.report.setReportState(data.reportState);
            this.report.setLockedByUserId(data.lockedByUserId);
            this.report.setLockedByUserName(data.lockedByUserName);
            this.report.setLockedAt(data.lockedAt);
            this.report.setEvidences(data.evidences);

        } catch (error) {
            
            console.error(error);
        }
    }

    /**
     * Método que establece la fila del reporte.
     * @param { ReportRow } reportRow Elemento customizado que es una fila de reporte de la lista de reportes.
     */
    setReportRow(reportRow) {

        this.reportRow = reportRow;
    }

    /**
     * Método que obtiene los botones de descartar evidencias.
     * @author jesus.zepeda@unah.edu.hn
     * @version 1.0
     * @since 2026/03/30
     * @date 2026/03/30
     * @returns {Array<HTMLElement>} Array de botones de descartar evidencias.
     */
    getDiscardEvidenceButtonsInformation() {

        return this.discardEvidenceButtonsInformation;
    }

    /**
     * Método que establece la información de la ventana modal para a partir de la fila del reporte.
     * @author jesus.zepeda@unah.edu.hn
     * @version 3.0
     * @since 2026/03/22
     * @date 2026/03/30
     * @param {ReportRow} reportRow Elemento customizado que es una fila de reporte de la lista de reportes.
     */
    async setModalInformation(reportRow = null) {

        if (reportRow) {
            this.setReportRow(reportRow);
        }

        const apiURL = new URL(`${window.location.origin}${this.apiUrlReportEvidencesGet}`);
        apiURL.searchParams.append("idReport", this.reportRow.getReportId());
        await this.setReportInformation(apiURL);

        const lockedByUserId = this.report.getLockedByUserId();
        const lockedByUserName = this.report.getLockedByUserName();
        const lockedAt = this.report.getLockedAt();

        let isReportBlocked = false;
        if (lockedByUserId !== null && lockedByUserName !== null && lockedAt !== null) {
            isReportBlocked = true;
        }

        const titleElement = this.querySelector(`#${this.modalTitleId}`);
        titleElement.innerHTML = `<span>Reporte #${this.report.getReportId()}</span> <span class="text-muted fs-6 fw-normal ms-sm-2 border-sm-start ps-sm-2 d-block d-sm-inline">${this.report.getCreatedDate()}</span> <span class="badge ${this.reportRow.getReportStateBadge(this.report.getReportState())} align-middle ms-sm-2">${this.report.getReportState()}</span>`;

        if (isReportBlocked) {
            const reportInReviewAlert = this.querySelector(`#${this.reportInReviewAlertId}`);
            reportInReviewAlert.classList.remove("d-none");
            reportInReviewAlert.innerHTML = `
<div class="alert alert-info" role="alert">
    <h4 class="alert-heading">Reporte en revisión</h4>
    <p>Este reporte está siendo revisado por el usuario ${this.report.getLockedByUserName()} desde ${convertUTCToHondurasTime(this.report.getLockedAt())}.</p>
</div>
            `;
        }

        const descriptionTextareaElement = this.querySelector(`#${this.descriptionTextareaId}`);
        descriptionTextareaElement.textContent = this.report.getDescription() || "Sin descripción proporcionada...";

        const reportRiskTypesContainer = this.querySelector(`#${this.riskTypesContainerId}`);
        reportRiskTypesContainer.innerHTML = "";
        this.report.getRiskTypes().forEach(riskType => {
            const riskTypeBadge = document.createElement("span");
            riskTypeBadge.classList.add("badge", "badge-risk-type", this.reportRow.getRiskTypeBadge(riskType), "shadow-sm");
            riskTypeBadge.textContent = riskType;
            reportRiskTypesContainer.appendChild(riskTypeBadge);
        });

        const userLocationParagraphElement = this.querySelector(`#${this.userLocationParagraphId}`);
        const latitude = this.report.getLatitude();
        const longitude = this.report.getLongitude();
        if (latitude && longitude) {
            userLocationParagraphElement.innerHTML = `
<div class="d-flex align-items-center flex-wrap gap-2">
    <span class="text-secondary">${latitude}, ${longitude}</span>
    <a href="https://maps.google.com/?q=${latitude},${longitude}" target="_blank" class="btn btn-sm btn-outline-primary">
        <i class="bi bi-geo-alt"></i> Ver en mapa
    </a>
</div>
            `;
        } else {
            userLocationParagraphElement.textContent = "Ubicación no disponible";
        }

        const reportantUserAgentParagraphElement = this.querySelector(`#${this.reportantUserAgentParagraphId}`);
        reportantUserAgentParagraphElement.textContent = this.report.getReportantUserAgent() || "Desconocido";

        const reportState = this.report.getReportState();

        const discardReportButton = this.querySelector(`#${this.discardReportButtonId}`);
        const createCaseButton = this.querySelector(`#${this.createCaseButtonId}`);
        const attachToCaseButton = this.querySelector(`#${this.attachToCaseButtonId}`);

        if (reportState === "Descartado" || isReportBlocked) {
            
            discardReportButton.classList.add("d-none");
            createCaseButton.classList.add("d-none");
            attachToCaseButton.classList.add("d-none");

        } else {
            discardReportButton.classList.remove("d-none");
            createCaseButton.classList.remove("d-none");
            attachToCaseButton.classList.remove("d-none");
        }

        if (reportState === "Anexado a caso") {
            
            discardReportButton.classList.add("d-none");
        }

        const evidencesContainer = this.querySelector(`#${this.evidencesContainerId}`);
        evidencesContainer.innerHTML = "";
        const evidences = this.report.getEvidences();

        evidences.forEach(evidence => {
            
            const evidenceReport = document.createElement("evidence-report");
            evidenceReport.setAttribute("data-evidence-id", evidence.id);
            evidenceReport.setAttribute("data-evidence-url", evidence.url);
            evidenceReport.setAttribute("data-evidence-mime-type", evidence.mimeType);
            evidenceReport.setAttribute("data-evidence-state", evidence.state);
            evidenceReport.setAttribute("data-evidence-latitude", evidence.latitude);
            evidenceReport.setAttribute("data-evidence-longitude", evidence.longitude);
            evidenceReport.setAttribute("data-discard-evidence-button-id", `discard-evidence-button-${evidence.id}`);

            // Si el reporte está anexado a un caso, descartado o en revisión, o si solo hay una evidencia, el botón de descartar evidencia estará bloqueado.
            const discardEvidenceIsLocked = (reportState === "Anexado a caso" || reportState === "Descartado" || isReportBlocked || evidences.length === 1);
            evidenceReport.setAttribute("data-discard-evidence-is-locked", discardEvidenceIsLocked);

            console.log("Evidencia bloqueada?", discardEvidenceIsLocked);
            evidencesContainer.appendChild(evidenceReport);

            if (!discardEvidenceIsLocked && evidence.state !== "Descartada") {
                
                const discardEvidenceButton = this.querySelector(`#discard-evidence-button-${evidence.id}`);
                this.discardEvidenceButtonsInformation.push({
                    button: discardEvidenceButton,
                    evidenceId: evidence.id
                });
            }
        });
    }

    //TODO: Documentar
    async unlockReport() {
        
        try {
            const response = await fetch(
                `${this.apiUrlUnlockReport}${this.report.getReportId()}`,
                {
                    method: "POST"
                }
            );

            if (!response.ok) {
                throw new Error(`Error al desbloquear el reporte: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al desbloquear el reporte: ${responseData.message}`);
            }

            console.log("Reporte desbloqueado exitosamente."); //TODO: Borrar
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Método que limpia todas las partes dinámicas de la ventana modal.
     * @author jesus.zepeda@unah.edu.hn
     * @version 1.0
     * @since 2026/03/22
     * @date 2026/03/22
     */
    clearAllProperties() {

        const titleElement = this.querySelector(`#${this.modalTitleId}`);
        if (titleElement) titleElement.innerHTML = "";

        const descriptionTextareaElement = this.querySelector(`#${this.descriptionTextareaId}`);
        if (descriptionTextareaElement) descriptionTextareaElement.textContent = "";

        const reportRiskTypesContainer = this.querySelector(`#${this.riskTypesContainerId}`);
        if (reportRiskTypesContainer) reportRiskTypesContainer.innerHTML = "";

        const userLocationParagraphElement = this.querySelector(`#${this.userLocationParagraphId}`);
        if (userLocationParagraphElement) userLocationParagraphElement.textContent = "";

        const reportantUserAgentParagraphElement = this.querySelector(`#${this.reportantUserAgentParagraphId}`);
        if (reportantUserAgentParagraphElement) reportantUserAgentParagraphElement.textContent = "";

        const evidencesContainer = this.querySelector(`#${this.evidencesContainerId}`);
        if (evidencesContainer) evidencesContainer.innerHTML = "";

        this.report = null;
        this.reportRow = null;
    }
}

/**
 * Método que registra el elemento customizado view-report-modal.
 */
const registerViewReportModal = () => {

    customElements.define("view-report-modal", ViewReportModal);
}

export { registerViewReportModal };