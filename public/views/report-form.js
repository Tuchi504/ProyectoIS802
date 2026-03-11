export default () => {
    let view_report = `
        <report-form
            data-content-box-id="contentBox"
            data-description-text-area-id="descriptionTextArea"
            data-input-capturator-file-id="inputCapturatorFile"
            data-input-capturator-video-id="inputCapturatorVideo"
            data-input-capturator-audio-id="inputCapturatorAudio"
            data-container-showman-id="containerShowman"
            data-submit-button-id="submitButton"
        ></report-form>
    `;

    let div = document.createElement("div");

    div.innerHTML = view_report;
    
    return div;
};