class ReportsList extends HTMLElement {

    constructor() {
        super();
        this.apiUrlReportsGet = null;
        this.numberOfPages = 0;
        this.reports = [];
    }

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

const registerReportsList = () => {

    customElements.define("reports-list", ReportsList);
}

export { registerReportsList };