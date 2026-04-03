import { convertHondurasTimetoUTC } from "../utils/time-helper.js";

/**
 * Clase que se encarga de manejar las acciones de la lista de reportes.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/21
 * @date 2026/03/23
 */
class ActionListReports {

    //Bandera para evitar que se realicen múltiples peticiones al mismo tiempo
    static isFetching = false;

    /**
     * Método que se encarga de filtrar los reportes
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/03/21
     * @date 2026/03/30
     * @param {ReportsList} reportsList Elemento customizado que contiene filas de reportes.
     * @param {Pagination} pagination Elemento customizado que contiene la paginación.
     * @param {Boolean} isFilterByPage Bandera para indicar si se está filtrando por página.
     * @param {Event} event Evento que desencadena el filtrado.
     * @returns {void} No retorna nada.
     */
    static async filterReports(reportsList, pagination, isFilterByPage, event) {

        if (ActionListReports.isFetching) return;
        ActionListReports.isFetching = true;

        try {
            const reportsFilter = this;

            const startDateInput = reportsFilter.querySelector("#start-date-filter");
            const endDateInput = reportsFilter.querySelector("#end-date-filter");
            const selectedRiskTypesFilter = reportsFilter.querySelectorAll("input[name='risk-types-filter']:checked");
            const statusFilter = reportsFilter.querySelector("#report-status-filter");
            let currentPage = null;

            if (isFilterByPage) {
                currentPage = pagination.getCurrentPage();
            } else {
                //Reiniciar la paginación a la primera página si no se está filtrando por página
                pagination.setCurrentPage(1);
                currentPage = pagination.getCurrentPage();
            }

            const startDate = startDateInput.value;
            const endDate = endDateInput.value;
            const riskTypes = Array.from(selectedRiskTypesFilter).map(checkbox => checkbox.value);
            const status = statusFilter.value;

            const apiURL = new URL(`${window.location.origin}${reportsList.apiUrlReportsGet}`);

            apiURL.searchParams.append("page", parseInt(currentPage));

            if (startDate && startDate !== "") apiURL.searchParams.append("startDate", convertHondurasTimetoUTC(startDate, false));
            if (endDate && endDate !== "") apiURL.searchParams.append("endDate", convertHondurasTimetoUTC(endDate, true));

            riskTypes.forEach(riskType => apiURL.searchParams.append("riskTypes[]", parseInt(riskType)));
            if (status && status !== "") {
                apiURL.searchParams.append("stateId", status);
            }

            const { numberOfPages, reports } = await reportsList.getReports(apiURL.toString());

            reportsList.update(reports);
            pagination.update(parseInt(numberOfPages));
        } catch (error) {
            console.error(error);
        } finally {
            ActionListReports.isFetching = false;
        }
    }

    /**
     * Método que se encarga de filtrar los reportes por página
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/23
     * @date 2026/03/30
     * @param {ReportsList} reportsList Elemento customizado que contiene filas de reportes.
     * @param {ReportsFilter} reportsFilter Elemento customizado que contiene la paginación.
     * @param {Event} event Evento que desencadena el filtrado.
     * @returns 
     */
    static async filterReportsByPage(reportsList, reportsFilter, event) {

        if (ActionListReports.isFetching) return;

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

        //Filtrar de nuevo con la página nueva, con call para setear a reportsFilter como el this
        ActionListReports.filterReports.call(reportsFilter, reportsList, pagination, true, event);
    }
}

export default ActionListReports;