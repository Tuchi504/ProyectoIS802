import { registerErrorToast } from "../utils/ErrorToast.js";
import ActionReport from "./ActionReport.js";
import { registerArchiveItem } from "./archive-item.js";
import { registerReportForm } from "./report-form.js";
import { registerRiskTypeItem } from "./risk-type-item.js";


registerRiskTypeItem();
registerErrorToast();
registerArchiveItem();

const [
    landingButton,
    helpButton,
    loginButton,
    reportFormContainer,
    riskTypesContainer,
    riskDescriptionTextarea,
    filesContainer,
    fileInput,
    imageInput,
    videoInput,
    audioInput,
    sendReportButton
] = await registerReportForm();

const reportsPostApiURL = reportFormContainer.dataset.apiUrlReportsPost;
const reportEvidencesPostApiURL = reportFormContainer.dataset.apiUrlReportEvidencesPost;

fileInput.addEventListener("change", ActionReport.showFile.bind(null, filesContainer, reportEvidencesPostApiURL));
imageInput.addEventListener("change", ActionReport.showImage.bind(null, filesContainer, reportEvidencesPostApiURL));
videoInput.addEventListener("change", ActionReport.showVideo.bind(null, filesContainer, reportEvidencesPostApiURL));
audioInput.addEventListener("change", ActionReport.showAudio.bind(null, filesContainer, reportEvidencesPostApiURL));

sendReportButton.addEventListener("click", ActionReport.sendReport.bind(null, riskTypesContainer, riskDescriptionTextarea, reportsPostApiURL));

window.addEventListener("load", ActionReport.setReportUUID);

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js")
    });
}