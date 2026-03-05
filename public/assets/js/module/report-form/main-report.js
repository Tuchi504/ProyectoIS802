import { pushSendReportButton, renderReportForm } from "./report-form.js";
import ActionReport from "./ActionReport.js";

const [
    contentBox,
    inputCapturatorFile,
    inputCapturatorVideo,
    inputCapturatorAudio,
    containerShowman,
    submitButton
] = renderReportForm();

inputCapturatorFile.addEventListener("change", ActionReport.showFiles.bind(null,containerShowman));
inputCapturatorVideo.addEventListener("change", ActionReport.showVideos.bind(null,containerShowman));
inputCapturatorAudio.addEventListener("change", ActionReport.showAudios.bind(null,containerShowman));

submitButton.addEventListener("click", pushSendReportButton.bind(null,contentBox));