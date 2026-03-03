import { pushSendReportButton, renderReportForm } from "./report-form.js";
import ActionReport from "./ActionReport.js";

const [contentBox,
    inputCapuratorFile,
    inputCapuratorVideo,
    inputCapuratorAudio,
    containerShowman,
    submitButton
] = renderReportForm();

inputCapuratorFile.addEventListener("change", ActionReport.showFiles.bind(null,containerShowman));
inputCapuratorVideo.addEventListener("change", ActionReport.showVideos.bind(null,containerShowman));
inputCapuratorAudio.addEventListener("change", ActionReport.showAudios.bind(null,containerShowman));

submitButton.addEventListener("click", pushSendReportButton.bind(null,contentBox));