export default () => {
    let view_report = `
<report-form
    data-landing-button-id="landing-button"
    data-help-button-id="help-button"
    data-login-button-id="login-button"
    data-report-form-container-id="report-form-container"
    data-api-url-reports-post="/api/reports/post/"
    data-api-url-report-evidences-post = "/api/report-evidences/post/"
    data-api-url-delete-evidence = "/api/report-evidences/delete/"
    data-risk-types-container-id="risk-types-container"
    data-risk-description-modal-button-id="risk-description-modal-button"
    data-risk-description-preview-id="risk-description-preview"
    data-files-container-id="files-container"
    data-file-input-id="file-input"
    data-image-input-id="image-input"
    data-video-input-id="video-input"
    data-audio-input-id="audio-input"
    data-send-report-button-id="send-report-button"
></report-form>
<risk-description-modal
    data-risk-description-modal-id="risk-description-modal"
    data-risk-description-modal-textarea-id="risk-description-modal-textarea"
    data-risk-description-modal-character-count-id="risk-description-modal-character-count"
    data-risk-description-modal-close-button-id="risk-description-modal-close-button"
    data-risk-description-modal-save-button-id="risk-description-modal-save-button"
></risk-description-modal>
    `;

    let div = document.createElement("div");

    div.innerHTML = view_report;
    
    return div;
};