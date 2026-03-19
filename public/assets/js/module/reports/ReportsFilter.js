class ReportsFilter extends HTMLElement {
    
    constructor() {
        super();
        this.apiUrlRiskTypesGet = null;
        this.apiUrlReportStatesGet = null;
    }

    async connectedCallback() {

        const filterCollapseId = this.getAttribute("data-filter-collapse-id");
        const startDateFilterId = this.getAttribute("data-start-date-filter-id");
        const endDateFilterId = this.getAttribute("data-end-date-filter-id");
        const riskTypeFilterId = this.getAttribute("data-risk-type-filter-id");
        const statusFilterId = this.getAttribute("data-status-filter-id");
        this.apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        this.apiUrlReportStatesGet = this.getAttribute("data-api-url-report-states-get");
        const riskTypes = await this.getRiskTypes(this.apiUrlRiskTypesGet);
        const reportStates = await this.getReportStates(this.apiUrlReportStatesGet);

        this.outerHTML = `
<div class="collapse d-md-block" id="${filterCollapseId}">
    <div class="filters-card p-2 p-md-3 mb-2">
        <div class="row g-2">
            <div class="col-12 col-md-4">
                <div class="input-group input-group-sm">
                    <span class="input-group-text">Fecha</span>
                    <input class="form-control" type="date" name="${startDateFilterId}" id="${startDateFilterId}">
                    <input class="form-control" type="date" name="${endDateFilterId}" id="${endDateFilterId}" value="${new Date().toISOString().split("T")[0]}">
                </div>
            </div>
            <div class="col-12 col-md-4">
                <div class="input-group input-group-sm">
                    <span class="input-group-text">Riesgo</span>
                    <select class="form-select" name="${riskTypeFilterId}" id="${riskTypeFilterId}">
                        <option value="">Todos</option>
                        ${riskTypes.map(riskType => `<option value="${riskType.id}">${riskType.name}</option>`)}
                    </select>
                </div>
            </div>
            <div class="col-12 col-md-4">
                <div class="input-group input-group-sm">
                    <span class="input-group-text">Estado</span>
                    <select class="form-select" name="${statusFilterId}" id="${statusFilterId}">
                        <option value="">Todos</option>
                        ${reportStates.map(reportState => `<option value="${reportState.id}">${reportState.name}</option>`)}
                    </select>
                </div>
            </div>
        </div>
    </div>
</div>
        `;
    }

    async getRiskTypes(apiUrlRiskTypesGet) {
        try {
            const response = await fetch(apiUrlRiskTypesGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los tipos de riesgo: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const riskTypes = dataResponse.data;

            return riskTypes;
        
        } catch (error) {

            console.error(error);
            return [];
        }
    }

    async getReportStates(apiUrlReportStatesGet) {
        try {
            const response = await fetch(apiUrlReportStatesGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los estados de los reportes: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const reportStates = dataResponse.data;

            return reportStates;

        } catch (error) {

            console.error(error);
            return [];
        }
    }
    
}

const registerReportsFilter = () => {

    customElements.define("reports-filter", ReportsFilter);
}

export { registerReportsFilter };