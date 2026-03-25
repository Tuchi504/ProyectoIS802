import { convertHondurasTimetoUTC } from "../utils/time-helper.js";

class ActionListReports {

    static isFetching = false;

    static async filterReports(reportsList, reportsFooter, isFilterByPage, event) {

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
                currentPage = reportsFooter.getCurrentPage();
            } else {
                reportsFooter.setCurrentPage(1);
                currentPage = reportsFooter.getCurrentPage();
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

            reportsList.updateReports(reports);
            reportsFooter.updatePagination(parseInt(numberOfPages));
        } finally {
            ActionListReports.isFetching = false;
        }
    }

    static async filterReportsByPage(reportsList, reportsFilter, event) {

        const reportsFooter = this;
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

        const currentPage = reportsFooter.getCurrentPage();

        //Determinar si fue "Anterior", "Siguiente" o un número de página específico
        if (clickedElement.id === reportsFooter.prevAnchorId) {
            newPage = currentPage - 1;
        } else if (clickedElement.id === reportsFooter.nextAnchorId) {
            newPage = currentPage + 1;
        } else {
            newPage = parseInt(clickedElement.textContent.trim());
            if (isNaN(newPage)) return;
        }

        //Establecer la nueva página
        reportsFooter.setCurrentPage(newPage);

        //Filtrar de nuevo con la página nueva
        await ActionListReports.filterReports.call(reportsFilter, reportsList, reportsFooter, true, event);
    }
}

export default ActionListReports;