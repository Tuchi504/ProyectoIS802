import { registerNavbar } from "../utils/Navbar.js";
import { registerCasesAnalystViewHeader } from "./CasesAnalystViewHeader.js";
import { registerCasesFilter } from "./CasesFilter.js";
import { registerCasesList } from "./CasesList.js";
import { registerCaseRow } from "./CaseRow.js";
import { registerViewCaseModal } from "./ViewCaseModal.js";
import { registerCaseGeneralInfo } from "./CaseGeneralInfo.js";
import { registerCaseNotes } from "./CaseNotes.js";
import { registerCaseRelationsTab } from "./CaseRelationsTab.js";
import { registerCaseSolutionForm } from "./CaseSolutionForm.js";
import { registerCaseReportsTab } from "./CaseReportsTab.js";
import { registerViewReportOffcanvas } from "./ViewReportOffcanvas.js";
import { registerEvidenceReport } from "../reports/EvidenceReport.js";
import { registerPagination } from "../utils/Pagination.js";
import { registerCasesFooter } from "./CasesFooter.js";
import { registerErrorToast } from "../utils/ErrorToast.js";
import { registerSuccessModal } from "../utils/SuccessModal.js";
import { registerArchiveItem } from "../report-form/archive-item.js";
import { registerDiscardResourceModal } from "../utils/DiscardResourceModal.js";
import ActionListCases from "./ActionListCases.js";

const waitCasesAnalystViewHeader = new Promise((resolve) => {
    document.addEventListener("cases-analyst-view-header-rendered", () => {
        resolve();
    });
});

const waitCasesFilter = new Promise((resolve) => {
    document.addEventListener("cases-filter-rendered", () => {
        resolve();
    });
});

const waitCasesList = new Promise((resolve) => {
    document.addEventListener("cases-list-rendered", () => {
        resolve();
    });
});

const waitPagination = new Promise((resolve) => {
    document.addEventListener("pagination-rendered", () => {
        resolve();
    });
});

const waitCasesFooter = new Promise((resolve) => {
    document.addEventListener("cases-footer-rendered", () => {
        resolve();
    });
});

registerNavbar();
registerCasesAnalystViewHeader();
registerCasesFilter();
registerCasesList();
registerCaseRow();
registerViewCaseModal();
registerCaseGeneralInfo();
registerCaseNotes();
registerCaseRelationsTab();
registerCaseSolutionForm();
registerCaseReportsTab();
registerViewReportOffcanvas();
registerEvidenceReport();
registerPagination();
registerErrorToast();
registerSuccessModal();
registerArchiveItem();
registerDiscardResourceModal();
registerCasesFooter();

//Esperar a que todos los componentes se hayan renderizado
await Promise.all([waitCasesAnalystViewHeader, waitCasesFilter, waitCasesList, waitCasesFooter, waitPagination]);

const casesFilter = document.querySelector("cases-filter");
const casesList = document.querySelector("cases-list");
const pagination = document.querySelector("custom-pagination");

const numberOfPages = casesList.getNumberOfPages();

pagination.update(numberOfPages);

casesFilter.addEventListener("change", ActionListCases.filterCases.bind(casesFilter, casesList, pagination, false));
pagination.addEventListener("click", ActionListCases.filterCasesByPage.bind(pagination, casesList, casesFilter));