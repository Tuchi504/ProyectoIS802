/**
 * Clase que representa a la lista de reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/16
 * @date 2026/03/21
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
        this.paginationUlId = null;
        this.prevAnchorId = null;
        this.nextAnchorId = null;
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    async connectedCallback() {

        this.reportRowsContainerId = this.getAttribute("data-report-rows-container-id");
        this.apiUrlReportsGet = this.getAttribute("data-api-url-reports-get");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        const { numberOfPages, reports } = await this.getReports(this.apiUrlReportsGet);
        this.numberOfPages = numberOfPages;
        this.reports = reports;
        
        this.paginationUlId = this.getAttribute("data-pagination-ul-id");
        this.prevAnchorId = this.getAttribute("data-prev-anchor-id");
        this.nextAnchorId = this.getAttribute("data-next-anchor-id");

        this.innerHTML = `
<div data-api-url-reports-get="${this.apiUrlReportsGet}" class="reports-list" id="${this.reportRowsContainerId}">
    ${this.renderReports(this.reports)}
</div>
<reports-footer
    data-pagination-ul-id="${this.paginationUlId}"
    data-prev-anchor-id="${this.prevAnchorId}"
    data-next-anchor-id="${this.nextAnchorId}"
    data-number-of-pages="${this.numberOfPages}"
></reports-footer>
        `;

        document.dispatchEvent(new CustomEvent("reports-list-rendered", { bubbles: true, composed: true }));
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
     * @version 1.0
     * @since 2026/03/21
     * @date 2026/03/21
     */
    updateReports(reports) {
        this.reports = reports;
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
        const reportDate = report.CREATED_AT;
        const riskTypes = report.RISK_TYPES_NAMES;
        const evidenceCount = report.TOTAL_EVIDENCES;
        const reportState = report.STATE_NAME;

        const reportDateUTC = new Date(reportDate.replace(' ', 'T') + 'Z');
        const reportDateUTCminus6 = new Date(reportDateUTC).toLocaleString('es-HN', { timeZone: 'America/Tegucigalpa' });

        return `
<report-row
    data-api-url-report-evidences-get="${this.apiUrlReportEvidencesGet}"
    data-report-id="${reportId}"
    data-report-date="${reportDateUTCminus6}"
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