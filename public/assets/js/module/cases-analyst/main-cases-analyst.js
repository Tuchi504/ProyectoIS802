import { registerNavbar } from "../utils/Navbar.js";
import { registerCasesAnalystViewHeader } from "./CasesAnalystViewHeader.js";
import { registerCasesFilter } from "./CasesFilter.js";
import { registerCasesList } from "./CasesList.js";
import { registerCaseRow } from "./CaseRow.js";
import { registerPagination } from "../utils/Pagination.js";
import { registerCasesFooter } from "./CasesFooter.js";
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
registerPagination();
registerCasesFooter();

await Promise.all([waitCasesAnalystViewHeader, waitCasesFilter, waitCasesList, waitCasesFooter, waitPagination]);

const casesFilter = document.querySelector("cases-filter");
const casesList = document.querySelector("cases-list");
const pagination = document.querySelector("custom-pagination");

console.log(casesFilter);
console.log(casesList);
console.log(pagination);

const numberOfPages = casesList.getNumberOfPages();

pagination.update(numberOfPages);

casesFilter.addEventListener("change", ActionListCases.filterCases.bind(casesFilter, casesList, pagination, false));
