import { registerNavbar } from "../../module/utils/Navbar.js" 
import { registerDashboard, DashboardDisplay } from "../../module/dashboard/DashboardDisplay.js";
import { registerErrorToast } from "../utils/ErrorToast.js";

registerNavbar();
registerDashboard();
registerErrorToast();

const buttonExporEjec = document.getElementById("buttonExportEjec");

if(buttonExporEjec){
    buttonExporEjec.addEventListener("click",()=>{
        DashboardDisplay.showEjecReport();
    });
}

const buttonExportClient = document.getElementById("buttonExportClient");

if(buttonExportClient){
    buttonExportClient.addEventListener("click",()=>{
        DashboardDisplay.buildReportClient();
    });
}