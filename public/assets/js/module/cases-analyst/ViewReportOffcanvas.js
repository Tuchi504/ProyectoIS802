import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import Report from "../reports/Report.js";
import { getRiskTypeBadge } from "../utils/row-styler.js";

/**
 * Clase que representa a un offcanvas de Bootstrap en el cual se puede visualizar la información de un reporte
 * asociado a un caso, estando en un estado netamente de "visualización".
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/04/01
 * @date 2026/04/08
 */
class ViewReportOffcanvas extends HTMLElement {

    constructor() {
        super();
        this.reportIdSpanId = null;
        this.createdAtTextId = null;
        this.riskTypesContainerId = null;
        this.descriptionTextId = null;
        this.advancedInfoAccordionId = null;
        this.advancedInfoCollapseId = null;
        this.userLocationParagraphId = null;
        this.reportantUserAgentParagraphId = null;
        this.evidencesContainerId = null;
        this.apiUrlReportEvidencesGet = null;

        this.report = null;
    }

    /**
     * Método que se ejecuta cuando el componente es insertado en el DOM.
     */
    connectedCallback() {

        this.reportIdSpanId = this.getAttribute("data-report-id-span-id");
        this.createdAtTextId = this.getAttribute("data-created-at-text-id");
        this.riskTypesContainerId = this.getAttribute("data-risk-types-container-id");
        this.descriptionTextId = this.getAttribute("data-description-text-id");
        this.advancedInfoAccordionId = this.getAttribute("data-advanced-info-accordion-id");
        this.advancedInfoCollapseId = this.getAttribute("data-advanced-info-collapse-id");
        this.userLocationParagraphId = this.getAttribute("data-user-location-paragraph-id");
        this.reportantUserAgentParagraphId = this.getAttribute("data-reportant-user-agent-paragraph-id");
        this.evidencesContainerId = this.getAttribute("data-evidences-container-id");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        this.style.display = "contents";

        this.innerHTML = `
<div class="offcanvas offcanvas-end shadow-lg w-100" tabindex="-1" id="report-offcanvas" aria-labelledby="report-offcanvasLabel">
    <div class="offcanvas-header bg-white border-bottom py-3">
        <div class="d-flex flex-column gap-2">
            <h5 class="offcanvas-title fw-bold text-dark" id="report-offcanvasLabel">
                Reporte #<span id="${this.reportIdSpanId}"></span>
            </h5>
            <h6 class="fw-bold text-dark">Fecha y hora de creación: <span id="${this.createdAtTextId}"></span></h6>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body bg-light">
        <div class="card border-0 shadow-sm mb-4">
            <div class="card-body">
                <div class="mb-3">
                    <label class="fw-bold text-muted small mb-2 d-block">Tipos de Riesgo</label>
                    <div id="${this.riskTypesContainerId}" class="d-flex flex-wrap gap-2">
                    </div>
                </div>
                <div class="mb-3">
                    <label class="fw-bold text-muted small mb-2 d-block">Descripción Original</label>
                    <p id="${this.descriptionTextId}" class="text-dark mb-0 fs-6"></p>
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
        </div>
        <h6 class="fw-bold mb-3 d-flex align-items-center text-dark px-1">Evidencias Adjuntas</h6>
        <div id="${this.evidencesContainerId}" class="d-flex flex-row flex-wrap justify-content-center gap-3">
        </div>
    </div>
</div>
        `;
    }

    /**
     * Método que se encarga de obtener la información del reporte haciendo una petición al backend,
     * y luego guardarla en un objeto para su posterior uso.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/08
     * @param {string} apiURL URL del API para obtener la información del reporte.
     */
    async setReportInformation(apiURL) {
        try {
            const response = await fetch(apiURL);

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
     * Método que se encarga de establecer la información del reporte en el offcanvas.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/08
     * @param {string} reportId Id del reporte a establecer su información.
     */
    async setContent(reportId) {

        const apiURL = new URL(`${window.location.origin}${this.apiUrlReportEvidencesGet}`);
        apiURL.searchParams.append("idReport", reportId);

        await this.setReportInformation(apiURL);

        const reportIdSpan = this.querySelector(`#${this.reportIdSpanId}`);
        const createdAtText = this.querySelector(`#${this.createdAtTextId}`);
        const riskTypesContainer = this.querySelector(`#${this.riskTypesContainerId}`);
        const descriptionText = this.querySelector(`#${this.descriptionTextId}`);
        const userLocationParagraph = this.querySelector(`#${this.userLocationParagraphId}`);
        const reportantUserAgentParagraph = this.querySelector(`#${this.reportantUserAgentParagraphId}`);
        const evidencesContainer = this.querySelector(`#${this.evidencesContainerId}`);
        
        reportIdSpan.textContent = this.report.getReportId();
        createdAtText.textContent = this.report.getCreatedDate();
        descriptionText.textContent = this.report.getDescription();
        reportantUserAgentParagraph.textContent = this.report.getReportantUserAgent();

        riskTypesContainer.innerHTML = "";
        this.report.getRiskTypes().forEach(riskType => {
            const riskTypeBadge = document.createElement("span");
            riskTypeBadge.classList.add("badge", "badge-risk-type", getRiskTypeBadge(riskType), "shadow-sm");
            riskTypeBadge.textContent = riskType;
            riskTypesContainer.appendChild(riskTypeBadge);
        });

        const latitude = this.report.getLatitude();
        const longitude = this.report.getLongitude();

        userLocationParagraph.innerHTML = `
<div class="d-flex align-items-center flex-wrap gap-2">
    <span class="text-secondary">${latitude}, ${longitude}</span>
    <a href="https://maps.google.com/?q=${latitude},${longitude}" target="_blank" class="btn btn-sm btn-outline-primary">
        <i class="bi bi-geo-alt"></i> Ver en mapa
    </a>
</div>
`;
        evidencesContainer.innerHTML = "";
        this.report.getEvidences().forEach(evidence => {
            
            const evidenceReport = document.createElement("evidence-report");
            evidenceReport.setAttribute("data-evidence-id", evidence.id);
            evidenceReport.setAttribute("data-evidence-url", evidence.url);
            evidenceReport.setAttribute("data-evidence-mime-type", evidence.mimeType);
            evidenceReport.setAttribute("data-evidence-state", evidence.state);
            evidenceReport.setAttribute("data-evidence-latitude", evidence.latitude);
            evidenceReport.setAttribute("data-evidence-longitude", evidence.longitude);
            evidenceReport.setAttribute("data-discard-evidence-is-locked", "true");

            evidencesContainer.appendChild(evidenceReport);
        });
    }
}

/**
 * Función que se encarga de registrar el componente en el DOM.
 */
const registerViewReportOffcanvas = () => {
    customElements.define("view-report-readonly-offcanvas", ViewReportOffcanvas);
}

export { registerViewReportOffcanvas };