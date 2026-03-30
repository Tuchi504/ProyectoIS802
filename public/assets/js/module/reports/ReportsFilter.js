import { convertUTCToHondurasTime } from "../utils/time-helper.js";

/**
 * Clase que representa al conjunto de filtros para los reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/17
 * @date 2026/03/21
 */
class ReportsFilter extends HTMLElement {
    
    constructor() {
        super();
        this.filterCollapseId = null;
        this.startDateFilterId = null;
        this.endDateFilterId = null;
        this.riskTypesFilterName = null;
        this.reportStatusFilterId = null;
        this.apiUrlRiskTypesGet = null;
        this.apiUrlReportStatesGet = null;
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    async connectedCallback() {

        this.filterCollapseId = this.getAttribute("data-filter-collapse-id");
        this.startDateFilterId = this.getAttribute("data-start-date-filter-id");
        this.endDateFilterId = this.getAttribute("data-end-date-filter-id");
        this.riskTypesFilterName = this.getAttribute("data-risk-types-filter-name");
        this.reportStatusFilterId = this.getAttribute("data-report-status-filter-id");
        this.apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        this.apiUrlReportStatesGet = this.getAttribute("data-api-url-report-states-get");
        const riskTypes = await this.getRiskTypes(this.apiUrlRiskTypesGet);
        const reportStates = await this.getReportStates(this.apiUrlReportStatesGet);

        this.innerHTML = `
<div class="collapse d-xxl-block" id="${this.filterCollapseId}">
    <div class="filters-card p-2 p-md-3 mb-2">
        <div class="row g-2">
            <div class="col-12 col-lg-6 col-xxl-6">
                <div class="input-group input-group-sm">
                    <label class="input-group-text" for="${this.startDateFilterId}">Inicio</label>
                    <input class="form-control" type="date" name="${this.startDateFilterId}" id="${this.startDateFilterId}">
                    <label class="input-group-text" for="${this.endDateFilterId}">Fin</label>
                    <input class="form-control" type="date" name="${this.endDateFilterId}" id="${this.endDateFilterId}" value="${new Date().toLocaleDateString("en-CA", {timeZone: "America/Tegucigalpa"})}">
                </div>
            </div>
            <div class="col-12 col-lg-6 col-xxl-6">
                <div class="input-group input-group-sm">
                    <span class="input-group-text">Estado</span>
                    <select class="form-select" name="${this.reportStatusFilterId}" id="${this.reportStatusFilterId}">
                        <option value="">Todos</option>
                        ${reportStates.map(reportState => `<option value="${reportState.id}">${reportState.name}</option>`)}
                    </select>
                </div>
            </div>
            <div class="col-12 col-lg-12 col-xxl-12">
                <div class="input-group input-group-sm">
                    <span class="input-group-text">Tipos de riesgo</span>
                    <div class="form-control d-flex flex-wrap gap-2 justify-content-between align-items-center">
                        ${riskTypes.map(riskType => `
                            <div class="form-check form-check-inline">
                                <input class="form-check-input" type="checkbox" name="${this.riskTypesFilterName}" id="${this.riskTypesFilterName}-${riskType.id}" value="${riskType.id}">
                                <label class="form-check-label" for="${this.riskTypesFilterName}-${riskType.id}">${riskType.name}</label>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
        `;
        document.dispatchEvent(new CustomEvent("reports-filter-rendered", { bubbles: true, composed: true }));
    }

    /**
     * Método que obtiene los tipos de riesgo.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/17
     * @date 2026/03/17
     * @param {string} apiUrlRiskTypesGet URL de la API para obtener los tipos de riesgo.
     * @returns {Promise<Array<Object>>} Array de objetos con los tipos de riesgo.
     */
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

    /**
     * Método que obtiene el catálogo de estados de los reportes.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/17
     * @date 2026/03/17
     * @param {string} apiUrlReportStatesGet URL de la API para obtener los estados de los reportes.
     * @returns {Promise<Array<Object>>} Array de objetos con los estados de los reportes.
     */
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

/**
 * Función que registra el componente ReportsFilter en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/17
 * @date 2026/03/17
 */
const registerReportsFilter = () => {

    customElements.define("reports-filter", ReportsFilter);
}

export { registerReportsFilter };