import SPARouter from "./SPARouter.js";
import { registerNavbar } from "./Navbar.js";
import { registerErrorToast } from "../utils/ErrorToast.js";
import { registerSuccessModal } from "../utils/SuccessModal.js";
import { registerRiskTypeItem } from "../report-form/risk-type-item.js";
import { registerArchiveItem } from "../report-form/archive-item.js";
import { registerRiskDescriptionModal } from "../report-form/riskDescriptionModal.js";
import { registerReportForm } from "../report-form/report-form.js";
import { registerLandingPage } from "../landing-page/landing-page.js";
import {registerHelpPage} from "../help-page/help-page.js";

registerErrorToast();
registerSuccessModal();
registerRiskTypeItem();
registerArchiveItem();
registerRiskDescriptionModal();
registerReportForm();
registerLandingPage();
registerHelpPage();
registerNavbar();

const routes = {
    "/home": {
        viewLoader: () => import("./mount-landing-page.js"),
        css: "/assets/css/landing-page/style.css"
    },
    "/report-form": {
        viewLoader: () => import("./mount-report-form.js"),
        css: "/assets/css/report-form/style.css"
    },
    "/help": {
        viewLoader: () => import("./mount-help-page.js"),
        css: "/assets/css/help-page/style.css"
    }
};

const router = new SPARouter(routes, "/report-form");

window.addEventListener("DOMContentLoaded", () => {
    router.handleRoute();
});

window.addEventListener("load", () => {
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js", {type: "module"})
            .then(async (registration) => {
                
                console.log("Service worker registrado!");
                
                //Inicio de carga en segundo plano de pendientes
                const swReady = await navigator.serviceWorker.ready;
                //Si SyncManager está disponible
                if ("SyncManager" in window) {
                    //Registrar sync en caso de que hubieran pendientes
                    try {
                        await swReady.sync.register("sync-reports");
                        console.log("Sync de pedientes registrado.");
                    } catch (e) {
                        console.error("No se pudo registrar el sync de pedientes", e);
                    }
                } else {
                    //Si Background Sync no está disponible pero hay Service Worker
                    if (navigator.serviceWorker.controller) {
                        console.log("Background Sync no soportado. Forzando a procesar pendientes en primer plano.");
                        navigator.serviceWorker.controller.postMessage({ type: "FORCE_SYNC" });
                    }
                }
            }
        )
        .catch(err => console.error("Error registrando SW:", err));
    }
});
