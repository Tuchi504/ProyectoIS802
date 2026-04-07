class CaseReportsTab extends HTMLElement {

    constructor() {
        super();
        this.caseReportsListContainerId = null;
    }

    connectedCallback() {

        this.caseReportsListContainerId = this.getAttribute("data-case-reports-list-container-id");
        this.viewReportReadonlyOffcanvasId = this.getAttribute("data-view-report-readonly-offcanvas-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="mb-4">
    <h5 class="fw-bold mb-3 border-bottom pb-2 text-dark">Reportes Asociados a este Caso</h5>
    <p class="text-muted">A continuación se muestran los reportes que respaldan este caso.</p>
</div>
<div class="list-group list-group-flush border rounded shadow-sm bg-white" id="${this.caseReportsListContainerId}">
    <div class="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3">
        <div>
            <div class="d-flex w-100 justify-content-between mb-1">
                <h6 class="mb-1 fw-bold text-dark">Reporte #502 - <span class="text-muted fw-normal">01/04/2026</span></h6>
            </div>
            <p class="mb-1 text-truncate text-secondary w-75">Poste a punto de caer sobre vivienda...</p>
        </div>
        <div>
            <button class="btn btn-outline-primary btn-sm view-report-btn shadow-sm">Ver Evidencias</button>
        </div>
    </div>
</div>
        `;
    }

    createCaseReportsList(reportInformation) {
        return `
<div class="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3">
    <div>
        <div class="d-flex w-100 justify-content-between mb-1">
            <h6 class="mb-1 fw-bold text-dark">Reporte #${reportInformation.reportId} - <span class="text-muted fw-normal">${convertUTCToHondurasTime(reportInformation.createdAt)}</span></h6>
        </div>
        <p class="mb-1 text-truncate text-secondary w-75">${reportInformation.description}</p>
    </div>
    <div>
        <button data-report-id="${reportInformation.reportId}" data-bs-toggle="offcanvas" data-bs-target="#${this.viewReportReadonlyOffcanvasId}" class="view-report-button btn btn-outline-primary btn-sm view-report-btn shadow-sm">Ver Evidencias</button>
    </div>
</div>
`;
    }       

    setContent(caseReportsData, caseRow) {
        
        const caseReportsListContainer = this.querySelector(`#${this.caseReportsListContainerId}`);
        const viewReportReadonlyOffcanvas = this.querySelector(`#${this.viewReportReadonlyOffcanvasId}`);

        caseReportsListContainer.innerHTML = "";
        
        caseReportsData.forEach(reportInformation => {
            caseReportsListContainer.innerHTML += this.createCaseReportsList(reportInformation);
        });

        const viewReportButtons = this.querySelectorAll(".view-report-button");
        viewReportButtons.forEach(button => {
            button.addEventListener("click", () => {
                const reportId = button.getAttribute("data-report-id");
                viewReportReadonlyOffcanvas.setContent(reportId, caseRow);
            });
        });
    }
}

const registerCaseReportsTab = () => {
    customElements.define("case-reports-tab", CaseReportsTab);
}

export { registerCaseReportsTab };