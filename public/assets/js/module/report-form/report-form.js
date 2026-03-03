import ActionReport from "./ActionReport.js";

class ReportForm extends HTMLElement {

    connectedCallback() {

        const contentBoxId = this.getAttribute('data-content-box-id');
        const descriptionTextAreaId = this.getAttribute('data-description-textarea-id');
        const inputCapturatorFileId = this.getAttribute('data-input-capturator-file-id');
        const inputCapturatorVideoId = this.getAttribute('data-input-capturator-video-id');
        const inputCapturatorAudioId = this.getAttribute('data-input-capturator-audio-id');
        const containerShowmanId = this.getAttribute('data-container-showman-id');
        const submitButtonId = this.getAttribute('data-submit-button-id');

        this.outerHTML = `
<div class="d-flex vh-100 flex-column justify-content-center align-items-center mb-4">
    <div id="${contentBoxId}" class="centered-box p-3 rounded-4 ">
        <p>Ingrese una breve descripción de su reporte</p>
        <p>(opcional)</p>
        <textarea class="form-control my-2" id="${descriptionTextAreaId}" rows="5"></textarea>
        <p class="my-2">Ingrese una o varias evidencias de su reporte</p>
        <div id="${containerShowmanId}" class="border border-2 rounded p-2 m-2 w-100 h-25 overflow-auto">
        </div>
        <div class="d-flex justify-content-evenly mt-4 w-100">
            <div class="buttons">
                <label for="${inputCapturatorFileId}" class="bi bi-upload"></label>
                <input type="file" id="${inputCapturatorFileId}" multiple hidden>
            </div>
            <div class="buttons">
                <label for="${inputCapturatorVideoId}" class="bi bi-camera-video"></label>
                <input type="file" id="${inputCapturatorVideoId}" accept="video/*" capture="environment" multiple hidden>
            </div>
            <div class="buttons">
                <label for="${inputCapturatorAudioId}" class="bi bi-mic"></label>
                <input type="file" id="${inputCapturatorAudioId}" accept="audio/*" capture="user" multiple hidden>
            </div>
        </div>
    </div>
    <button id="${submitButtonId}" type="button" class="btn btn-outline-secondary mt-2">Enviar reporte</button>
</div>
        `;
    }
}

const renderReportForm = () => {
    customElements.define('report-form', ReportForm);

    const contentBox = document.querySelector("#contentBox");
    const inputCapturatorFile = document.querySelector("#inputCapturatorFile");
    const inputCapturatorVideo = document.querySelector("#inputCapturatorVideo");
    const inputCapturatorAudio = document.querySelector("#inputCapturatorAudio");
    const containerShowman = document.querySelector("#containerShowman");
    const submitButton = document.querySelector("#submitButton");

    return [contentBox, inputCapturatorFile, inputCapturatorVideo, inputCapturatorAudio, containerShowman, submitButton];
}

const pushSendReportButton = (contentBox, clickEvent) => {

    ActionReport.send(contentBox, clickEvent);
}

export { renderReportForm, pushSendReportButton };