class ActionListReports {

    static async filterReports(reportsList, reportsFooter, event) {

        const reportsFilter = this;

        const startDateInput = reportsFilter.querySelector("#start-date-filter");
        const endDateInput = reportsFilter.querySelector("#end-date-filter");
        const selectedRiskTypesFilter = reportsFilter.querySelectorAll("input[name='risk-types-filter']:checked");
        const statusFilter = reportsFilter.querySelector("#report-status-filter");
        const currentPage = reportsFooter.getCurrentPage();

        const startDate = startDateInput.value;
        const endDate = endDateInput.value;
        const riskTypes = Array.from(selectedRiskTypesFilter).map(checkbox => checkbox.value);
        const status = statusFilter.value === "" ? null : parseInt(statusFilter.value);

        const apiURL = new URL(`${window.location.origin}${reportsList.apiUrlReportsGet}`);

        apiURL.searchParams.append("page", parseInt(currentPage));
        riskTypes.forEach(riskType => apiURL.searchParams.append("riskTypes[]", parseInt(riskType)));
        if (status) {
            apiURL.searchParams.append("stateId", status);
        }
        apiURL.searchParams.append("startDate", startDate);
        apiURL.searchParams.append("endDate", endDate);

        const { numberOfPages, reports } = await reportsList.getReports(apiURL.toString());

        reportsList.updateReports(reports);
        reportsFooter.updatePagination(numberOfPages);
    }

    static async viewReport(reportId, apiUrlReportGet, reportModal) {

        const apiURL = new URL(`${window.location.origin}${apiUrlReportGet}`);
        apiURL.searchParams.append("reportId", reportId);

        reportModal.show(apiURL.toString());
    }
}

export default ActionListReports;