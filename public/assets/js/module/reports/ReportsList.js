import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
/**
 * Clase que representa a la lista de reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 4.0
 * @since 2026/03/16
 * @date 2026/04/09
 */
class ReportsList extends HTMLElement {

    /**
     * Constructor de la clase ReportsList.
     */
    constructor() {
        super();
        this.reportRowsContainerId = null;
        this.apiUrlReportsGet = null;
        this.apiUrlReportEvidencesGet = null;
        this.numberOfPages = 0;
        this.reports = [];
        this.selectedReports = [];

        this.attachToCaseButton = null;
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    async connectedCallback() {

        this.reportRowsContainerId = this.getAttribute("data-report-rows-container-id");
        this.apiUrlReportsGet = this.getAttribute("data-api-url-reports-get");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        this.attachReportsModalId = this.getAttribute("data-attach-reports-modal-id");
        this.attachReportsModalTitleId = this.getAttribute("data-attach-reports-modal-title-id");
        this.attachReportsSelectedReportsCountId = this.getAttribute("data-attach-reports-selected-reports-count-id");
        this.attachReportsSelectedReportsContainerId = this.getAttribute("data-attach-reports-selected-reports-container-id");
        this.attachReportsSearchCaseInputId = this.getAttribute("data-attach-reports-search-case-input-id");
        this.attachReportsSearchResultsCountId = this.getAttribute("data-attach-reports-search-results-count-id");
        this.attachReportsSearchResultsContainerId = this.getAttribute("data-attach-reports-search-results-container-id");
        this.attachReportsAttachReportsButtonId = this.getAttribute("data-attach-reports-attach-reports-button-id");
        this.apiUrlCasesSearchGet = this.getAttribute("data-api-url-cases-search-get");
        this.apiUrlReportAttachmentsPost = this.getAttribute("data-api-url-report-attachments-post");

        const { numberOfPages, reports } = await this.getReports(this.apiUrlReportsGet);
        this.numberOfPages = numberOfPages;
        this.reports = reports;

        this.style.display = "contents";

        this.innerHTML = `
<div data-api-url-reports-get="${this.apiUrlReportsGet}" class="reports-list" id="${this.reportRowsContainerId}">
    ${this.renderReports(this.reports)}
</div>
        `;

        //Se dispara un evento para notificar que el componente de lista de reportes ha sido renderizado
        document.dispatchEvent(new CustomEvent("reports-list-rendered", { bubbles: true, composed: true }));
    }

    /**
     * Método que se encarga de establecer un handler para un evento click sobre el botón de "Anexar" cuya función es la de anexar reportes a un caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     */
    setAttachToCaseButtonClickHandler() {

        this.attachToCaseButton.addEventListener("click", () => {

            this.attachToCaseButton.disabled = true;

            const attachReportsModal = document.createElement("attach-reports-modal");
            attachReportsModal.setAttribute("data-modal-id", this.attachReportsModalId);
            attachReportsModal.setAttribute("data-modal-title-id", this.attachReportsModalTitleId);
            attachReportsModal.setAttribute("data-selected-reports-count-id", this.attachReportsSelectedReportsCountId);
            attachReportsModal.setAttribute("data-selected-reports-container-id", this.attachReportsSelectedReportsContainerId);
            attachReportsModal.setAttribute("data-search-case-input-id", this.attachReportsSearchCaseInputId);
            attachReportsModal.setAttribute("data-attach-reports-search-results-count-id", this.attachReportsSearchResultsCountId);
            attachReportsModal.setAttribute("data-search-results-container-id", this.searchResultsContainerId);
            attachReportsModal.setAttribute("data-attach-reports-button-id", this.attachReportsAttachReportsButtonId);
            attachReportsModal.setAttribute("data-api-url-cases-search-get", this.apiUrlCasesSearchGet);
            attachReportsModal.setAttribute("data-api-url-report-attachments-post", this.apiUrlReportAttachmentsPost);

            document.body.appendChild(attachReportsModal);

            const attachReportsModalElement = attachReportsModal.querySelector(`#${this.attachReportsModalId}`);

            const bootstrapModal = new bootstrap.Modal(attachReportsModalElement);

            bootstrapModal.show();
            
            attachReportsModal.setSelectedReports(this.selectedReports);

            attachReportsModal.addEventListener("hidden.bs.modal", () => {
                this.attachToCaseButton.disabled = this.selectedReports.length === 0;
                attachReportsModal.remove();
            });
        });
    }

    /**
     * Método que establece el handler change de ReportsList, el cual se encarga de manejar los eventos change de los checkboxes de los reportes.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     */
    setReportsListChangeHandler() {
        
        this.addEventListener("change", (event) => {
            const changeElement = event.target;
            
            if (changeElement.type === "checkbox") {
                //Obtener el reportRow padre del checkbox
                const reportRow = changeElement.closest("report-row");

                if (reportRow.reportState !== "Descartado") {
                    if (changeElement.checked) {
                        //Agregar el reportRow a la lista de reportes seleccionados
                        this.selectedReports.push(reportRow);
                    } else {
                        //Remover el reportRow de la lista de reportes seleccionados
                        this.selectedReports = this.selectedReports.filter(report => report !== reportRow);
                    }
                } else {
                    renderErrorToast("No se puede anexar un reporte descartado");
                    changeElement.checked = false;
                }

                this.attachToCaseButton.disabled = this.selectedReports.length === 0;
            }
        });
    }

    /**
     * Método que establece el botón de anexar a caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     * @param {HTMLElement} attachToCaseButton Botón de anexar a caso.
     */
    setAttachToCaseButton(attachToCaseButton) {

        this.attachToCaseButton = attachToCaseButton;

        //Establecer handler click de AttachToCaseButton
        this.setAttachToCaseButtonClickHandler();

        //Establecer handler change de ReportsList
        this.setReportsListChangeHandler();
    }

    /**
     * Método que obtiene el número de páginas de los reportes anónimos.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/30
     * @date 2026/03/30
     * @returns {number} Número de páginas de los reportes anónimos.
     */
    getNumberOfPages() {
        
        return this.numberOfPages;
    }

    /**
     * Método que obtiene los reportes anónimos de la API.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/16
     * @date 2026/03/17
     * @param {string} apiUrlReportsGet URL de la API para obtener los reportes anónimos.
     * @returns {Promise<{numberOfPages: number, reports: Array<Object>}>} Número de páginas y reportes anónimos.
     */
    async getReports(apiUrlReportsGet) {

        try {
            const response  = await fetch(apiUrlReportsGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los reportes: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();
            
            if (!dataResponse.status) {
                throw new Error(`Error al obtener los reportes: ${dataResponse.message}`);
            }

            const numberOfPages = dataResponse.numPages;
            const reports = dataResponse.data;

            return { numberOfPages, reports };

        } catch (error) {

            console.error(error);
            return { numberOfPages: 0, reports: [] };
        }
    }

    /**
     * Método que renderiza los reportes anónimos.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/21
     * @date 2026/03/21
     * @param {Array<Object>} reports Reportes anónimos.
     * @returns {string} HTML en string con los reportes anónimos.
     */
    renderReports(reports) {

        let reportsHTML = "";

        reports.forEach(report => {
            reportsHTML += this.renderReportRow(report);
        });

        return reportsHTML;
    }

    /**
     * Método que actualiza los reportes anónimos.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/21
     * @date 2026/04/09
     */
    update(reports) {
        this.reports = reports;
        this.selectedReports = [];
        this.attachToCaseButton.disabled = true;

        const reportsContainer = this.querySelector(`#${this.reportRowsContainerId}`);
        reportsContainer.innerHTML = this.renderReports(this.reports);
    }

    /**
     * Método que renderiza una fila de reporte anónimo.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/03/16
     * @date 2026/03/21
     * @param {Object} report Reporte anónimo.
     * @returns {string} Fila de reporte anónimo.
     */
    renderReportRow(report) {
        const reportId = report.ID_REPORT;
        const reportDate = convertUTCToHondurasTime(report.CREATED_AT);
        const riskTypes = report.RISK_TYPES_NAMES;
        const evidenceCount = report.TOTAL_EVIDENCES;
        const reportState = report.STATE_NAME;

        return `
<report-row
    data-api-url-report-evidences-get="${this.apiUrlReportEvidencesGet}"
    data-report-id="${reportId}"
    data-report-date="${reportDate}"
    data-report-risk-types="${riskTypes.join(",")}"
    data-report-evidence-count="${evidenceCount}"
    data-report-state="${reportState}"
></report-row>
        `;
    }
}

/**
 * Función que registra el componente ReportsList en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/16
 * @date 2026/03/16
 */
const registerReportsList = () => {

    customElements.define("reports-list", ReportsList);
}

export { registerReportsList };