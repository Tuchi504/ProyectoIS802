/**
 * Clase que representa a la lista de reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/16
 * @date 2026/03/17
 */
class ReportsList extends HTMLElement {

    /**
     * Constructor de la clase ReportsList.
     */
    constructor() {
        super();
        this.apiUrlReportsGet = null;
        this.numberOfPages = 0;
        this.reports = [];
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     
     */
    async connectedCallback() {

        const reportRowsContainerId = this.getAttribute("data-report-rows-container-id");
        this.apiUrlReportsGet = this.getAttribute("data-api-url-reports-get");
        const { numberOfPages, reports } = await this.getReports(this.apiUrlReportsGet);
        this.numberOfPages = numberOfPages;
        this.reports = reports;
        const prevAnchorId = this.getAttribute("data-prev-anchor-id");
        const nextAnchorId = this.getAttribute("data-next-anchor-id");

        this.outerHTML = `
<div class="reports-list" id="${reportRowsContainerId}">
    ${this.reports.map(
        report => this.renderReportRow(report)
    ).join("")}
</div>
<reports-footer
    data-prev-anchor-id="${prevAnchorId}"
    data-next-anchor-id="${nextAnchorId}"
    data-number-of-pages="${this.numberOfPages}"
></reports-footer>
        `;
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
     * Método que renderiza una fila de reporte anónimo.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/16
     * @date 2026/03/17
     * @param {Object} report Reporte anónimo.
     * @returns {string} Fila de reporte anónimo.
     */
    renderReportRow(report) {
        const reportId = report.ID_REPORT;
        const reportDate = report.CREATED_AT;
        const riskType = report.RISK_TYPE_NAME;
        const evidenceCount = report.EVIDENCES.length;
        const reportState = report.STATE_NAME;

        const reportDateUTC = new Date(reportDate.replace(' ', 'T') + 'Z');
        const reportDateUTCminus6 = new Date(reportDateUTC).toLocaleString('es-HN', { timeZone: 'America/Tegucigalpa' });

        return `
<report-row
    data-report-id="${reportId}"
    data-report-date="${reportDateUTCminus6}"
    data-report-risk-type="${riskType}"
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