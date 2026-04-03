import { registerNavbar } from "../utils/Navbar.js";
import { registerCasesAnalystViewHeader } from "./CasesAnalystViewHeader.js";
import { registerCasesFilter } from "./CasesFilter.js";
import { registerCasesList } from "./CasesList.js";
import { registerCaseRow } from "./CaseRow.js";
import { registerPagination } from "../utils/Pagination.js";
import { registerCasesFooter } from "./CasesFooter.js";

registerNavbar();
registerCasesAnalystViewHeader();
registerCasesFilter();
registerCasesList();
registerCaseRow();
registerPagination();
registerCasesFooter();