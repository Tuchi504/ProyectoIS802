import { convertHondurasTimetoUTC, convertUTCToHondurasTime } from "../utils/time-helper.js";

/**
 * Clase que representa a la lista de casos de riesgo ocupacional.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
class CasesList extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    async connectedCallback() {

        this.casesRowsContainerId = this.getAttribute("data-cases-rows-container-id");
        this.apiUrlCasesGet = this.getAttribute("data-api-url-cases-get");
        this.apiUrlCaseDetailGet = this.getAttribute("data-api-url-case-detail-get");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");
        this.apiUrlUnlockCasePost = this.getAttribute("data-api-url-unlock-case-post");
        this.apiUrlAssignCaseToMePut = this.getAttribute("data-api-url-assign-case-to-me-put");
        this.apiUrlAddCaseNotePost = this.getAttribute("data-api-url-add-case-note-post");
        this.apiUrlCaseSolutionPost = this.getAttribute("data-api-url-case-solution-post");
        this.apiUrlDetachReportPost = this.getAttribute("data-api-url-detach-report-post");
        this.viewCaseModalId = this.getAttribute("data-view-case-modal-id");
        
        const { numberOfPages, cases } = await this.getCases(this.apiUrlCasesGet);

        this.numberOfPages = numberOfPages;
        this.cases = cases;

        this.style.display = "contents";

        this.innerHTML = `
<div class="cases-list" id="${this.casesRowsContainerId}">
</div>
        `;

        this.renderCases();
        
        document.dispatchEvent(new CustomEvent("cases-list-rendered", { bubbles: true, composed: true }));
    }

    /**
     * Método que obtiene el número de páginas de los casos de riesgo ocupacional.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @returns {number} Número de páginas de los casos de riesgo ocupacional.
     */
    getNumberOfPages() {
        
        return this.numberOfPages;
    }

    /**
     * Método que obtiene los casos de riesgo ocupacional de la API.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {string} apiURL URL de la API para obtener los casos.
     * @returns {Promise<{numberOfPages: number, cases: Array<Object>}>} Número de páginas y casos de riesgo ocupacional.
     */
    async getCases(apiURL) {
        
        try {
            const response  = await fetch(apiURL);

            if (!response.ok) {
                throw new Error(`Error al obtener los casos: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();
            
            if (!dataResponse.status) {
                throw new Error(`Error al obtener los casos: ${dataResponse.message}`);
            }

            const numberOfPages = dataResponse.numPages;
            const cases = dataResponse.data;

            return { numberOfPages, cases };

        } catch (error) {

            console.error(error);
            return { numberOfPages: 0, cases: [] };
        }
    }

    /**
     * Método que renderiza los casos de riesgo ocupacional.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     */
    renderCases() {

        const casesRowsContainer = this.querySelector(`#${this.casesRowsContainerId}`);
        casesRowsContainer.innerHTML = "";

        this.cases.forEach(caseData => {
            const caseRow = document.createElement("case-row");
            caseRow.setAttribute("data-case-id", caseData.ID_CASE);
            caseRow.setAttribute("data-case-date", convertUTCToHondurasTime(caseData.CREATED_AT));
            caseRow.setAttribute("data-case-title", caseData.TITLE);
            caseRow.setAttribute("data-case-urgency-level", caseData.URGENCY_LEVEL);
            caseRow.setAttribute("data-case-risk-type", caseData.RISK_TYPE);
            caseRow.setAttribute("data-case-state", caseData.CASE_STATE);
            caseRow.setAttribute("data-case-reports-count", caseData.REPORTS_COUNT);
            caseRow.setAttribute("data-api-url-case-detail-get", this.apiUrlCaseDetailGet);
            caseRow.setAttribute("data-api-url-report-evidences-get", this.apiUrlReportEvidencesGet);
            caseRow.setAttribute("data-api-url-unlock-case-post", this.apiUrlUnlockCasePost);
            caseRow.setAttribute("data-api-url-assign-case-to-me-put", this.apiUrlAssignCaseToMePut);
            caseRow.setAttribute("data-api-url-add-case-note-post", this.apiUrlAddCaseNotePost);
            caseRow.setAttribute("data-api-url-case-solution-post", this.apiUrlCaseSolutionPost);
            caseRow.setAttribute("data-api-url-detach-report-post", this.apiUrlDetachReportPost);
            caseRow.setAttribute("data-view-case-modal-id", this.viewCaseModalId);
            casesRowsContainer.appendChild(caseRow);
        });
    }

    /**
     * Método que actualiza los casos de riesgo ocupacional, cuando se usa la paginación o los filtros.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {Array<Object>} cases Casos de riesgo ocupacional.
     */
    update(cases) {

        this.cases = cases;
        this.renderCases();
    }

    getApiUrlCasesGet() {
        return this.apiUrlCasesGet;
    }
}

const registerCasesList = () => {

    customElements.define("cases-list", CasesList);
};

export { registerCasesList };