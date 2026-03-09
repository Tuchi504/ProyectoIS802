import { registerErrorToast } from "../utils/ErrorToast.js";
import ActionReport from "./ActionReport.js";
import { registerArchiveItem } from "./archive-item.js";
import { registerReportForm } from "./report-form.js";
import { registerRiskTypeItem } from "./risk-type-item.js";
import { registerRiskDescriptionModal } from "./riskDescriptionModal.js";
import ActionRiskDescriptionModal from "./ActionRiskDescriptionModal.js";
import { registerSuccessModal } from "../utils/SuccessModal.js";

ActionReport.setReportUUID();
ActionReport.setUserLocation();

registerRiskTypeItem();
registerErrorToast();
registerSuccessModal();
registerArchiveItem();

const [
    landingButton,
    helpButton,
    loginButton,
    reportFormContainer,
    riskTypesContainer,
    riskDescriptionModalButton,
    riskDescriptionPreview,
    filesContainer,
    fileInput,
    imageInput,
    videoInput,
    audioInput,
    sendReportButton
] = await registerReportForm();

const [riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionModalCharacterCount, riskDescriptionModalCloseButton, riskDescriptionModalSaveButton] = registerRiskDescriptionModal();

const reportsPostApiURL = reportFormContainer.dataset.apiUrlReportsPost;
const reportEvidencesPostApiURL = reportFormContainer.dataset.apiUrlReportEvidencesPost;

fileInput.addEventListener("change", ActionReport.showFile.bind(null, filesContainer, reportEvidencesPostApiURL));
imageInput.addEventListener("change", ActionReport.showImage.bind(null, filesContainer, reportEvidencesPostApiURL));
videoInput.addEventListener("change", ActionReport.showVideo.bind(null, filesContainer, reportEvidencesPostApiURL));
audioInput.addEventListener("change", ActionReport.showAudio.bind(null, filesContainer, reportEvidencesPostApiURL));

sendReportButton.addEventListener("click", ActionReport.sendReport.bind(null, riskTypesContainer, riskDescriptionModalTextarea, filesContainer, reportsPostApiURL));

riskDescriptionModalButton.addEventListener("click", ActionRiskDescriptionModal.showModal.bind(null, riskDescriptionModal));
riskDescriptionModalTextarea.addEventListener("input", ActionRiskDescriptionModal.updateCharacterCount.bind(null, riskDescriptionModalCharacterCount, riskDescriptionModalSaveButton));
riskDescriptionModalCloseButton.addEventListener("click", ActionRiskDescriptionModal.hideModal.bind(null, riskDescriptionModal, riskDescriptionModalTextarea));
riskDescriptionModalSaveButton.addEventListener("click", ActionRiskDescriptionModal.saveDescription.bind(null, riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionPreview));

window.addEventListener("load", () => {
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").then(
            console.log("Service worker registrado!")
        );
        navigator.serviceWorker.ready.then(
            console.log("Service worker listo!")
        );
    }
});