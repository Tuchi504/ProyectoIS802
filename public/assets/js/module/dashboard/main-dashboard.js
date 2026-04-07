import { registerNavbar } from "../../module/utils/Navbar.js" 
import { registerDashboard } from "../../module/dashboard/DashboardDisplay.js";
import { registerErrorToast } from "../utils/ErrorToast.js";

registerNavbar();
registerDashboard();
registerErrorToast();