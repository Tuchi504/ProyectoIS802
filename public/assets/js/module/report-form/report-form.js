/**
 * Clase que representa el formulario de reporte.
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/02/28
 * @date 2026/03/08
 */
class ReportForm extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    async connectedCallback() {

        const landingButtonId = this.getAttribute('data-landing-button-id');
        const helpButtonId = this.getAttribute('data-help-button-id');
        const loginButtonId = this.getAttribute('data-login-button-id');
        const reportFormContainerId = this.getAttribute('data-report-form-container-id');
        const reportsPostApiURL = this.getAttribute('data-api-url-reports-post');
        const reportEvidencesPostApiUrl = this.getAttribute('data-api-url-report-evidences-post');
        const riskTypesContainerId = this.getAttribute('data-risk-types-container-id');
        const riskDescriptionModalButtonId = this.getAttribute('data-risk-description-modal-button-id');
        const riskDescriptionPreviewId = this.getAttribute('data-risk-description-preview-id');
        const filesContainerId = this.getAttribute('data-files-container-id');
        const fileInputId = this.getAttribute('data-file-input-id');
        const imageInputId = this.getAttribute('data-image-input-id');
        const videoInputId = this.getAttribute('data-video-input-id');
        const audioInputId = this.getAttribute('data-audio-input-id');
        const sendReportButtonId = this.getAttribute('data-send-report-button-id');

        this.outerHTML = `
<div class="row justify-content-center">
    <div class="col-12 col-md-10 col-lg-8 col-xl-6">
        <div class="d-flex justify-content-center justify-content-sm-end gap-1 mb-2">
            <button id="${landingButtonId}" class="btn btn-xs btn-outline-secondary py-0">Landing</button>
            <button id="${helpButtonId}" class="btn btn-xs btn-outline-secondary py-0">Ayuda</button>
            <button id="${loginButtonId}" class="btn btn-xs btn-primary py-0 px-2">Iniciar sesión</button>
        </div>
        <div data-api-url-reports-post="${reportsPostApiURL}" data-api-url-report-evidences-post="${reportEvidencesPostApiUrl}" id="${reportFormContainerId}" class="border rounded-3 shadow-sm p-3 bg-white">
            <div class="row text-center mb-1">
                <h2 class="h6 fw-bold mb-0">Reporte Anónimo</h2>
            </div>
            <div class="row">
                <div class="col">
                    <p class="small mb-1">Tipo de riesgo:</p>
                </div>
            </div>
            <div id="${riskTypesContainerId}" class="row gx-1 mt-0 d-flex justify-content-center"></div>
            <div class="row mb-2">
                <div class="col">
                    <!--botón opcional-->
                    <div class="text-center">
                        <button id="${riskDescriptionModalButtonId}" class="btn btn-xs btn-secondary py-0">Ingresar descripción (opcional)</button>
                    </div>
                    <p id="${riskDescriptionPreviewId}" class="small mb-1"></p>
                </div>
            </div>
            <div class="row mt-1">
                <div class="col">
                    <p class="small mb-1">Evidencias:</p>
                    <div id="${filesContainerId}" class="border border-1 shadow-sm overflow-auto mb-1"></div>
                </div>
            </div>
            <div class="d-flex justify-content-evenly w-100">
                <div class="buttons evidence-input">
                    <label for="${fileInputId}" class="bi bi-upload">
                        <input type="file" id="${fileInputId}" accept=".pdf,.doc,.docx,.txt,.odf" multiple hidden>
                    </label>
                </div>
                <div class="buttons evidence-input">
                    <label for="${imageInputId}" class="bi bi-camera">
                        <input type="file" id="${imageInputId}" accept="image/*" capture="environment" multiple hidden>
                    </label>
                </div>
                <div class="buttons evidence-input">
                    <label for="${videoInputId}" class="bi bi-camera-video">
                        <input type="file" id="${videoInputId}" accept="video/*" capture="environment" multiple hidden>
                    </label>
                </div>
                <div class="buttons evidence-input">
                    <label for="${audioInputId}" class="bi bi-mic">
                        <input type="file" id="${audioInputId}" accept="audio/*" capture="user" multiple hidden>
                    </label>
                </div>
            </div>
            <div class="row text-center mt-2">
                <div class="col">
                    <button id="${sendReportButtonId}" type="submit" class="btn btn-primary w-50">Enviar reporte</button>
                </div>
            </div>
        </div>
    </div>
</div>
        `;
    }
}

/**
 * Función que registra el elemento personalizado "report-form".
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/02/28
 * @date 2026/03/08
 */
const registerReportForm = async () => {

    customElements.define('report-form', ReportForm);

    const landingButton = document.querySelector("#landing-button");
    const helpButton = document.querySelector("#help-button");
    const loginButton = document.querySelector("#login-button");
    const reportFormContainer = document.querySelector("#report-form-container");
    const riskTypesContainer = document.querySelector("#risk-types-container");
    const riskDescriptionModalButton = document.querySelector("#risk-description-modal-button");
    const riskDescriptionPreview = document.querySelector("#risk-description-preview");
    const filesContainer = document.querySelector("#files-container");
    const fileInput = document.querySelector("#file-input");
    const imageInput = document.querySelector("#image-input");
    const videoInput = document.querySelector("#video-input");
    const audioInput = document.querySelector("#audio-input");
    const sendReportButton = document.querySelector("#send-report-button");

    let riskTypes = [];

    await fetch("/assets/data/risk-types.data.json")
        .then(response => response.json())
        .then(data => riskTypes = data.riskTypes);

    riskTypesContainer.innerHTML = riskTypes.map(riskType => `<risk-type-item data-risk-type-id="${riskType.id}" data-risk-type-image="${riskType.image}" data-risk-type-name="${riskType.name}" data-radio-input-name="risk-type"></risk-type-item>`).join('');

    return [ landingButton, helpButton, loginButton, reportFormContainer, riskTypesContainer, riskDescriptionModalButton, riskDescriptionPreview, filesContainer, fileInput, imageInput, videoInput, audioInput, sendReportButton ];
}

export { registerReportForm };