import Report from "./Report.js";

class ViewReportModal extends HTMLElement {

    constructor() {

        super();
        this.modalId = null;
        this.modalTitleId = null;
        this.reportDescriptionTextareaId = null;
        this.reportRiskTypesContainerId  = null;
        this.userLocationParagraphId = null;
        this.reportantUserAgentParagraphId = null;

        this.report = null;
        this.reportRow = null;
        this.apiUrlReportEvidencesGet = null;
    }

    async connectedCallback() {

        this.modalId = this.getAttribute("data-modal-id");
        this.modalTitleId = this.getAttribute("data-modal-title-id");
        this.reportDescriptionTextareaId = this.getAttribute("data-report-description-textarea-id");
        this.reportRiskTypesContainerId = this.getAttribute("data-report-risk-types-container-id");
        this.userLocationParagraphId = this.getAttribute("data-user-location-paragraph-id");
        this.reportantUserAgentParagraphId = this.getAttribute("data-reportant-user-agent-paragraph-id");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        console.log(this.modalId, this.modalTitleId, this.reportDescriptionTextareaId, this.reportRiskTypesContainerId, this.userLocationParagraphId, this.reportantUserAgentParagraphId, this.apiUrlReportEvidencesGet);

        this.innerHTML = `
<div class="modal" id="${this.modalId}" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 id = "${this.modalTitleId}" class="modal-title"></h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row">
                    <div class="col-12">
                        <label class="form-label" for="description">Descripción:</label>
                        <textarea id="${this.reportDescriptionTextareaId}" class="form-control overflow-y-scroll" rows="3" readonly></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label" for="">Tipos de riesgo reportados:</label>
                        <div id="${this.reportRiskTypesContainerId}" class="row d-flex gap-1 flex-row justify-content-between">
                        </div>
                    </div>
                    <div class="col-12">
                        <label class="form-label" for="reportantLocation">Ubicación del reportante:</label>
                        <p id = "${this.userLocationParagraphId}"></p> 
                    </div>
                    <div class="col-12">
                        <label class="form-label" for="reportantUserAgent">Información del dispositivo:</label>
                        <p id = "${this.reportantUserAgentParagraphId}"></p>
                    </div>
                    <!-- TODO: Implementar la visualización de evidencias -->
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            </div>
        </div>
    </div>
</div>
        `;
    }

    async getReportInformation(apiUrlReportGet) {
        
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
            this.report.setCreatedDate(data.createdDate);
            this.report.setDescription(data.description);
            this.report.setReportantUserAgent(data.userAgent);
            this.report.setLatitude(data.latitude);
            this.report.setLongitude(data.longitude);
            this.report.setRiskTypes(data.riskTypes.split(","));
            this.report.setReportState(data.reportState);
            this.report.setEvidences(data.evidences);

            return this.report;

        } catch (error) {
            
            console.error(error);
            return null;
        }
    }

    setReportRow(reportRow) {

        this.reportRow = reportRow;
    }

    async setModalInformation(reportRow) {

        this.setReportRow(reportRow);

        const apiURL = new URL(`${window.location.origin}${this.apiUrlReportEvidencesGet}`);
        apiURL.searchParams.append("idReport", this.reportRow.getReportId());
        this.report = await this.getReportInformation(apiURL);

        const titleElement = this.querySelector(`#${this.modalTitleId}`);
        titleElement.innerHTML = `Reporte #${this.report.getReportId()} del ${this.report.getCreatedDate()} <span class="badge badge-status ${this.reportRow.getReportStateBadge(this.report.getReportState())}">${this.report.getReportState()}</span>`;

        const descriptionTextareaElement = this.querySelector(`#${this.reportDescriptionTextareaId}`);
        descriptionTextareaElement.value = this.report.getDescription();

        const reportRiskTypesContainer = this.querySelector(`#${this.reportRiskTypesContainerId}`);
        reportRiskTypesContainer.innerHTML = "";
        this.report.getRiskTypes().forEach(riskType => {
            const riskTypeBadge = document.createElement("span");
            riskTypeBadge.classList.add("badge", "badge-risk-type", this.reportRow.getRiskTypeBadge(riskType));
            riskTypeBadge.textContent = riskType;
            reportRiskTypesContainer.appendChild(riskTypeBadge);
        });

        const userLocationParagraphElement = this.querySelector(`#${this.userLocationParagraphId}`);
        userLocationParagraphElement.textContent = `Latitud: ${this.report.getLatitude()}, Longitud: ${this.report.getLongitude()}`;

        const reportantUserAgentParagraphElement = this.querySelector(`#${this.reportantUserAgentParagraphId}`);
        reportantUserAgentParagraphElement.textContent = this.report.getReportantUserAgent();
    }

    clearAllProperties() {

        const titleElement = this.querySelector(`#${this.modalTitleId}`);
        titleElement.textContent = "";

        const descriptionTextareaElement = this.querySelector(`#${this.reportDescriptionTextareaId}`);
        descriptionTextareaElement.value = "";

        const reportRiskTypesContainer = this.querySelector(`#${this.reportRiskTypesContainerId}`);
        reportRiskTypesContainer.innerHTML = "";

        const userLocationParagraphElement = this.querySelector(`#${this.userLocationParagraphId}`);
        userLocationParagraphElement.textContent = "";

        const reportantUserAgentParagraphElement = this.querySelector(`#${this.reportantUserAgentParagraphId}`);
        reportantUserAgentParagraphElement.textContent = "";

        this.report = null;
        this.reportRow = null;
    }
}

const registerViewReportModal = () => {

    customElements.define("view-report-modal", ViewReportModal);
}

export { registerViewReportModal };