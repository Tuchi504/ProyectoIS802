class ViewReportModal extends HTMLElement {

    constructor() {
        super();
        this.report = null;
        this.apiUrlReportGet = null;
        this.modal = null;
    }

    connectedCallback() {

        this.apiUrlReportGet = this.getAttribute("data-api-url-report-get");

        this.report = this.getReport(this.apiUrlReportGet);

        this.innerHTML = `
<div class="modal" tabindex="-1">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">Report #${this.report.id} del ${this.report.createdDate}</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button type="button" class="btn btn-primary">Save changes</button>
            </div>
        </div>
    </div>
</div>
        `;
    }

    async getReport(apiUrlReportGet) {
        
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
}