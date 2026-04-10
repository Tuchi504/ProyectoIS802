/**
 * Clase que representa al filtro de casos de riesgos ocupacionales.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
class CasesFilter extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    async connectedCallback() {

        this.filterCollapseId = this.getAttribute("data-filter-collapse-id");
        this.startDateFilterId = this.getAttribute("data-start-date-filter-id");
        this.endDateFilterId = this.getAttribute("data-end-date-filter-id");
        this.riskTypesFilterName = this.getAttribute("data-risk-types-filter-name");
        this.urgencyLevelFilterId = this.getAttribute("data-urgency-level-filter-id");
        this.caseStatusFilterId = this.getAttribute("data-case-status-filter-id");

        this.apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        this.apiUrlUrgencyLevelsGet = this.getAttribute("data-api-url-urgency-levels-get");
        this.apiUrlCaseStatusGet = this.getAttribute("data-api-url-case-status-get");

        const riskTypes = await this.getRiskTypes(this.apiUrlRiskTypesGet);
        const urgencyLevels = await this.getUrgencyLevels(this.apiUrlUrgencyLevelsGet);
        const caseStates = await this.getCaseStates(this.apiUrlCaseStatusGet);

        this.style.display = "contents";

        this.innerHTML = `
<div class="toolbar mb-2">
    <button class="btn btn-outline-secondary btn-sm d-xxl-none" type="button" data-bs-toggle="collapse" data-bs-target="#${this.filterCollapseId}" aria-expanded="false" aria-controls="${this.filterCollapseId}">
        <i class="bi bi-funnel me-1"></i>Filtros<i class="bi bi-chevron-down ms-1 toolbar-chevron"></i>
    </button>
</div>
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
                    <select class="form-select" name="${this.caseStatusFilterId}" id="${this.caseStatusFilterId}">
                        <option value="">Todos</option>
                        ${caseStates.map(caseState => `<option value="${caseState.id}">${caseState.name}</option>`)}
                    </select>
                </div>
            </div>
            <div class="col-12 col-lg-6 col-xxl-6">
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
            <div class="col-12 col-lg-6 col-xxl-6">
                <div class="input-group input-group-sm">
                    <span class="input-group-text">Nivel de urgencia</span>
                    <select class="form-select" name="${this.urgencyLevelFilterId}" id="${this.urgencyLevelFilterId}">
                        <option value="">Todos</option>
                        ${urgencyLevels.map(urgencyLevel => `<option value="${urgencyLevel.id}">${urgencyLevel.name}</option>`)}
                    </select>
                </div>
            </div>
        </div>
    </div>
</div>
        `;

        document.dispatchEvent(new CustomEvent("cases-filter-rendered", { bubbles: true, composed: true }));
    }

    /**
     * Método que obtiene los tipos de riesgo.
     * Método copiado de la clase ReportsFilter del módulo reports.
     * Se piensa refactorizar para que sea reutilizable en ambos módulos.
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

            return riskTypes.sort((a, b) => a.id - b.id);
        
        } catch (error) {

            console.error(error);
            return [];
        }
    }

    /**
     * Método que obtiene los niveles de urgencia.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {string} apiUrlUrgencyLevelsGet URL de la API para obtener los niveles de urgencia.
     * @returns {Promise<Array<Object>>} Array de objetos con los niveles de urgencia.
     */
    async getUrgencyLevels(apiUrlUrgencyLevelsGet) {
        try {
            const response = await fetch(apiUrlUrgencyLevelsGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los niveles de urgencia: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const urgencyLevels = dataResponse.data;

            return urgencyLevels.sort((a, b) => a.id - b.id);
        
        } catch (error) {

            console.error(error);
            return [];
        }
    }

    /**
     * Método que obtiene los estados de los casos.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {string} apiUrlCaseStatusGet URL de la API para obtener los estados de los casos.
     * @returns {Promise<Array<Object>>} Array de objetos con los estados de los casos.
     */
    async getCaseStates(apiUrlCaseStatusGet) {
        try {
            const response = await fetch(apiUrlCaseStatusGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los estados de los casos: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const caseStates = dataResponse.data;

            return caseStates.sort((a, b) => a.id - b.id);
        
        } catch (error) {

            console.error(error);
            return [];
        }
    }

    /**
     * Método que obtiene la fecha de inicio del filtro.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {string} Fecha de inicio del filtro.
     */
    getStartDate() {
        return this.querySelector(`#${this.startDateFilterId}`).value;
    }

    /**
     * Método que obtiene la fecha de fin del filtro.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {string} Fecha de fin del filtro.
     */
    getEndDate() {
        return this.querySelector(`#${this.endDateFilterId}`).value;
    }

    /**
     * Método que obtiene los tipos de riesgo seleccionados.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {Array<number>} Array de números con los IDs de los tipos de riesgo seleccionados.
     */
    getSelectedRiskTypes() {
        const selectedRiskTypes = [];
        const riskTypes = this.querySelectorAll(`input[name="${this.riskTypesFilterName}"]`);

        riskTypes.forEach(riskType => {
            if (riskType.checked) {
                selectedRiskTypes.push(parseInt(riskType.value));
            }
        });

        return selectedRiskTypes;
    }

    /**
     * Método que obtiene el nivel de urgencia seleccionado.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {number|null} ID del nivel de urgencia seleccionado o null si no se seleccionó ninguno.
     */
    getUrgencyLevel() {
        const urgencyLevel = this.querySelector(`#${this.urgencyLevelFilterId}`).value;
        if (urgencyLevel == "") {
            return null;
        }
        return parseInt(urgencyLevel);
    }

    /**
     * Método que obtiene el estado del caso seleccionado.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {number|null} Id del estado del caso seleccionado o null si no se seleccionó ninguno.
     */
    getCaseStatus() {
        const caseStatus = this.querySelector(`#${this.caseStatusFilterId}`).value;
        if (caseStatus == "") {
            return null;
        }
        return parseInt(caseStatus);
    }
}

/**
 * Función que registra el componente CasesFilter en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
const registerCasesFilter = () => {
    
    customElements.define("cases-filter", CasesFilter);
};

export { registerCasesFilter };