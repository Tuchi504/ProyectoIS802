class ActionFilterReports {

    static async filterReports(reportsList, reportsFooter, event) {

        const reportsFilter = this;

        const startDateInput = reportsFilter.querySelector("#start-date-filter");
        const endDateInput = reportsFilter.querySelector("#end-date-filter");
        const selectedRiskTypesFilter = reportsFilter.querySelectorAll("input[name='risk-types-filter']:checked");
        const statusFilter = reportsFilter.querySelector("#report-status-filter");
        const currentPage = paginationUl.querySelector(".active").textContent;

        const startDate = startDateInput.value;
        const endDate = endDateInput.value;
        const riskTypes = Array.from(selectedRiskTypesFilter).map(checkbox => checkbox.value);
        const status = statusFilter.value;

        const apiURL = new URL(`${window.location.origin}${reportsList.apiUrlReportsGet}`);

        apiURL.searchParams.append("page", parseInt(currentPage));
        riskTypes.forEach(riskType => apiURL.searchParams.append("riskTypes[]", riskType));
        apiURL.searchParams.append("stateId", status);
        apiURL.searchParams.append("startDate", startDate);
        apiURL.searchParams.append("endDate", endDate);

        const { numberOfPages, reports } = await reportsList.getReports(apiURL.toString());

        reportsList.updateReports(reports);
        reportsFooter.updatePagination(numberOfPages);
    }
}

export default ActionFilterReports;