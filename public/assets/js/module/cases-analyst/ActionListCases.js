import { convertHondurasTimetoUTC } from "../utils/time-helper.js";

/**
 * Clase que se encarga de filtrar los casos de riesgos ocupacionales.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
class ActionListCases {

    static isFetching = false;

    /**
     * Método que filtra los casos de riesgos ocupacionales.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {ListCases} casesList Elemento customizado que contiene la lista de casos.
     * @param {Pagination} pagination Elemento customizado que contiene la paginación.
     * @param {boolean} isFilterByPage Indica si se está filtrando por página.
     * @param {Event} event Evento que disparó el filtro.
     * @returns {Promise<void>}
     */
    static async filterCases(casesList, pagination, isFilterByPage, event) {

        if (ActionListCases.isFetching) return;
        ActionListCases.isFetching = true;

        try {

            const casesFilter = this;

            const startDate = casesFilter.getStartDate();
            const endDate = casesFilter.getEndDate();
            const urgencyLevel = casesFilter.getUrgencyLevel();
            const selectedRiskTypes = casesFilter.getSelectedRiskTypes();
            const caseStatus = casesFilter.getCaseStatus();

            let currentPage = null;

            if (isFilterByPage) {
                currentPage = pagination.getCurrentPage();
            } else {
                pagination.setCurrentPage(1);
                currentPage = pagination.getCurrentPage();
            }

            const apiURL = new URL(`${window.location.origin}${casesList.getApiUrlCasesGet()}`);

            apiURL.searchParams.append("page", parseInt(currentPage));

            if (startDate && startDate !== "") apiURL.searchParams.append("startDate", convertHondurasTimetoUTC(startDate, false));
            if (endDate && endDate !== "") apiURL.searchParams.append("endDate", convertHondurasTimetoUTC(endDate, true));
            if (urgencyLevel && urgencyLevel !== "") apiURL.searchParams.append("urgencyLevel", parseInt(urgencyLevel));
            if (caseStatus && caseStatus !== "") apiURL.searchParams.append("caseStatus", parseInt(caseStatus));
            selectedRiskTypes.forEach(riskType => apiURL.searchParams.append("riskTypes[]", parseInt(riskType)));

            const { numberOfPages, cases } = await casesList.getCases(apiURL.toString());

            casesList.update(cases);
            pagination.update(parseInt(numberOfPages));

        } catch (error) {
            console.error(error);
        } finally {
            ActionListCases.isFetching = false;
        }
    }

    /**
     * Método que filtra los casos de riesgos ocupacionales por página.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {ListCases} casesList Elemento customizado que contiene la lista de casos.
     * @param {ReportsFilter} casesFilter Elemento customizado que contiene los filtros de casos.
     * @param {Event} event Evento que disparó el filtro.
     * @returns {Promise<void>}
     */
    static async filterCasesByPage(casesList, casesFilter, event) {

        if (ActionListCases.isFetching) return;

        const pagination = this;

        let newPage = null;

        //Identificar el elemento de la paginación al que se le dió clic
        const clickedElement = event.target.closest("li.page-item");
        
        //Si no se hizo clic sobre un elemento válido ó
        //Si el elemento está deshabilitado (el botón anterior o siguiente pueden ser)
        //Si el elemento está activo (el botón de la página actual)
        //Si el elemento es un separador (...)
        if (!clickedElement || 
            clickedElement.classList.contains("disabled") || 
            clickedElement.classList.contains("active") || 
            clickedElement.textContent.trim() === "...") {
            return;
        }

        const currentPage = pagination.getCurrentPage();

        //Determinar si fue "Anterior", "Siguiente" o un número de página específico
        if (clickedElement.id === pagination.prevAnchorId) {
            newPage = currentPage - 1;
        } else if (clickedElement.id === pagination.nextAnchorId) {
            newPage = currentPage + 1;
        } else {
            newPage = parseInt(clickedElement.textContent.trim());
            if (isNaN(newPage)) return;
        }

        //Establecer la nueva página
        pagination.setCurrentPage(newPage);

        //Filtrar de nuevo con la página nueva, con call para setear a casesFilter como el this
        ActionListCases.filterCases.call(casesFilter, casesList, pagination, true, event);
    }
}

export default ActionListCases;