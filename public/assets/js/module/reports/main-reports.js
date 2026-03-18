import { registerReportsFilter } from "./ReportsFilter.js";
import { registerReportsViewHeader } from "./ReportsViewHeader.js";
import { registerReportRow } from "./ReportRow.js";
import { registerReportsList } from "./ReportsList.js";
import { registerReportsFooter } from "./ReportsFooter.js";

registerReportsFilter();
const [
    createCaseButton,
    attachToCaseButton,
    startDateFilter,
    endDateFilter,
    riskTypeFilter,
    statusFilter
] = await registerReportsViewHeader();
registerReportRow();
registerReportsList();
registerReportsFooter();