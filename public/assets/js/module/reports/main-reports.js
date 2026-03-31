import { registerNavbar } from "../utils/Navbar.js";
import { registerReportsFilter } from "./ReportsFilter.js";
import { registerReportsViewHeader } from "./ReportsViewHeader.js";
import { registerReportRow } from "./ReportRow.js";
import { registerReportsList } from "./ReportsList.js";
import { registerPagination } from "../utils/Pagination.js";
import { registerReportsFooter } from "./ReportsFooter.js";
import { registerViewReportModal } from "./ViewReportModal.js";
import { registerEvidenceReport } from "./EvidenceReport.js";
import { registerCreateCaseModal } from "./CreateCaseModal.js";
import { registerCaseSuggestionCard } from "./CaseSuggestionCard.js";
import { registerArchiveItem } from "../report-form/archive-item.js";
import { registerDiscardResourceModal } from "./DiscardResourceModal.js";
import { registerErrorToast } from "../utils/ErrorToast.js";
import { registerSuccessModal } from "../utils/SuccessModal.js";
import ActionListReports from "./ActionListReports.js";

const waitReportsViewHeader = new Promise((resolve) => {
    document.addEventListener("reports-header-rendered", () => {
        resolve();
    });
});

const waitReportsFilter = new Promise((resolve) => {
    document.addEventListener("reports-filter-rendered", () => {
        resolve();
    });
});

const waitReportsList = new Promise((resolve) => {
    document.addEventListener("reports-list-rendered", () => {
        resolve();
    });
});

const waitPagination = new Promise((resolve) => {
    document.addEventListener("pagination-rendered", () => {
        resolve();
    });
});

const waitReportsFooter = new Promise((resolve) => {
    document.addEventListener("reports-footer-rendered", () => {
        resolve();
    });
});

registerNavbar();
registerReportsViewHeader();
registerReportsFilter();
registerReportsList();
registerReportRow();
registerPagination();
registerReportsFooter();
registerViewReportModal();
registerEvidenceReport();
registerCreateCaseModal();
registerCaseSuggestionCard();
registerArchiveItem();
registerDiscardResourceModal();
registerErrorToast();
registerSuccessModal();

await Promise.all([waitReportsViewHeader, waitReportsFilter, waitReportsList, waitReportsFooter, waitPagination]);

const createCaseButton = document.querySelector("#create-case-button");
const attachToCaseButton = document.querySelector("#attach-to-case-button");
const reportsFilter = document.querySelector("reports-filter");
const reportsList = document.querySelector("reports-list");
const pagination = document.querySelector("custom-pagination");

const numberOfPages = reportsList.getNumberOfPages();

pagination.update(numberOfPages);

reportsFilter.addEventListener("change", ActionListReports.filterReports.bind(reportsFilter, reportsList, pagination, false));
pagination.addEventListener("click", ActionListReports.filterReportsByPage.bind(pagination, reportsList, reportsFilter));
// reportsList.addEventListener("change", ActionRiskCases.updateActionsButtons.bind(null, createCaseButton, attachToCaseButton));
// createCaseButton.addEventListener("click", ActionRiskCases.createCase.bind(null, reportsList));
// attachToCaseButton.addEventListener("click", ActionRiskCases.attachToCase.bind(null, reportsList));