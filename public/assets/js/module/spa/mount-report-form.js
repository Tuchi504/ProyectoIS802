import ActionReport from "../report-form/ActionReport.js";
import ActionRiskDescriptionModal from "../report-form/ActionRiskDescriptionModal.js";
import { renderErrorToast } from "../utils/ErrorToast.js";

//Controlador para abortar eventos al cambiar de vista y así evitar eventos duplicados
let controller = null;

/**
 * Función que monta la vista del formulario de reporte.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 2.0
 * @since 2026/03/13
 * @date 2026/03/20
 * @param {HTMLElement} container Contenedor donde se montará la vista.
 */
const mountView = async (container) => {
    controller = new AbortController();
    const { signal } = controller;

    container.innerHTML = `
        <report-form
            data-report-form-container-id="report-form-container"
            data-api-url-reports-post="/api/reports/post/"
            data-api-url-report-evidences-post="/api/report-evidences/post/"
            data-risk-types-container-id="risk-types-container"
            data-risk-description-modal-button-id="risk-description-modal-button"
            data-risk-description-preview-id="risk-description-preview"
            data-files-container-id="files-container"
            data-file-input-id="file-input"
            data-image-input-id="image-input"
            data-video-input-id="video-input"
            data-audio-input-id="audio-input"
            data-send-report-button-id="send-report-button"
            data-step1-container-id="step-1-container"
            data-step2-container-id="step-2-container"
            data-next-step-button-id="next-step-button"
            data-back-step-button-id="back-step-button"
        ></report-form>
        <risk-description-modal
            data-risk-description-modal-id="risk-description-modal"
            data-risk-description-modal-textarea-id="risk-description-modal-textarea"
            data-risk-description-modal-character-count-id="risk-description-modal-character-count"
            data-risk-description-modal-close-button-id="risk-description-modal-close-button"
            data-risk-description-modal-save-button-id="risk-description-modal-save-button"
        ></risk-description-modal>
    `;

    //Espera a que se definan los web components 
    await Promise.all([
        customElements.whenDefined('report-form'),
        customElements.whenDefined('risk-description-modal')
    ]);

    //Establece el UUID del reporte
    ActionReport.setReportUUID();

    const riskTypesContainer = document.querySelector("#risk-types-container");
    if (riskTypesContainer) {
        try {
            //Obtiene los tipos de riesgo desde el archivo JSON y los muestra en el contenedor
            const response = await fetch("/assets/data/risk-types.data.json");
            const data = await response.json();
            const riskTypes = data.riskTypes;
            riskTypesContainer.innerHTML = riskTypes.map(riskType => 
                `<risk-type-item data-risk-type-id="${riskType.id}" data-risk-type-image="${riskType.image}" data-risk-type-name="${riskType.name}" data-checkbox-input-name="risk-types"></risk-type-item>`
            ).join('');
        } catch (e) {
            console.error("No se pudo cargar la información de los tipos de riesgo.", e);
        }
    }

    const reportFormContainer = document.querySelector("#report-form-container");
    const riskDescriptionModalButton = document.querySelector("#risk-description-modal-button");
    const riskDescriptionPreview = document.querySelector("#risk-description-preview");
    const filesContainer = document.querySelector("#files-container");
    const fileInput = document.querySelector("#file-input");
    const imageInput = document.querySelector("#image-input");
    const videoInput = document.querySelector("#video-input");
    const audioInput = document.querySelector("#audio-input");
    const sendReportButton = document.querySelector("#send-report-button");
    
    const step1Container = document.querySelector("#step-1-container");
    const step2Container = document.querySelector("#step-2-container");
    const nextStepButton = document.querySelector("#next-step-button");
    const backStepButton = document.querySelector("#back-step-button");

    const reportsPostApiURL = reportFormContainer.dataset.apiUrlReportsPost;
    const reportEvidencesPostApiURL = reportFormContainer.dataset.apiUrlReportEvidencesPost;

    const riskDescriptionModal = document.querySelector("#risk-description-modal");
    const riskDescriptionModalTextarea = document.querySelector("#risk-description-modal-textarea");
    const riskDescriptionModalCharacterCount = document.querySelector("#risk-description-modal-character-count");
    const riskDescriptionModalCloseButton = document.querySelector("#risk-description-modal-close-button");
    const riskDescriptionModalSaveButton = document.querySelector("#risk-description-modal-save-button");

    if (riskTypesContainer && nextStepButton && sendReportButton) {
        riskTypesContainer.addEventListener("change", (event) => {

            const selectedCheckboxes = [...riskTypesContainer.querySelectorAll('input[type="checkbox"]:checked')];
            const selectedCheckboxesCount = selectedCheckboxes.length;
            const selectedCheckbox = event.target;

            if (selectedCheckboxesCount > 0 && selectedCheckboxesCount <= 3) {
                
                nextStepButton.disabled = false;
            } else {
                
                selectedCheckbox.checked = false;
                if (selectedCheckboxesCount==0) nextStepButton.disabled = true;
                renderErrorToast("Debes selecionar mínimo de 1 y un máximo de 3 tipos de riesgo.");
            }
            ActionReport.updateSendReportButton(riskTypesContainer, sendReportButton);
        }, { signal });
    }

    if (nextStepButton && step1Container && step2Container) {
        nextStepButton.addEventListener("click", () => {
            step1Container.classList.replace('d-flex', 'd-none');
            step2Container.classList.replace('d-none', 'd-flex');
        }, { signal });
    }

    if (backStepButton && step1Container && step2Container) {
        backStepButton.addEventListener("click", () => {
            step2Container.classList.replace('d-flex', 'd-none');
            step1Container.classList.replace('d-none', 'd-flex');
        }, { signal });
    }

    if (fileInput) {
        fileInput.addEventListener("change", ActionReport.showFile.bind(null, riskTypesContainer, filesContainer, reportEvidencesPostApiURL, sendReportButton), { signal });
    }
    if (imageInput) {
        imageInput.addEventListener("change", ActionReport.showImage.bind(null, riskTypesContainer, filesContainer, reportEvidencesPostApiURL, sendReportButton), { signal });
    }
    if (videoInput) {
        videoInput.addEventListener("change", ActionReport.showVideo.bind(null, riskTypesContainer, filesContainer, reportEvidencesPostApiURL, sendReportButton), { signal });
    }
    if (audioInput) {
        audioInput.addEventListener("change", ActionReport.showAudio.bind(null, riskTypesContainer, filesContainer, reportEvidencesPostApiURL, sendReportButton), { signal });
    }

    if (sendReportButton) {
        sendReportButton.addEventListener("click", ActionReport.sendReport.bind(null, riskTypesContainer, riskDescriptionModalTextarea, riskDescriptionModalCharacterCount, riskDescriptionPreview, filesContainer, reportsPostApiURL), { signal });
    }

    if (riskDescriptionModalButton) {
        riskDescriptionModalButton.addEventListener("click", ActionRiskDescriptionModal.showModal.bind(null, riskDescriptionModal), { signal });
    }
    if (riskDescriptionModalTextarea) {
        riskDescriptionModalTextarea.addEventListener("input", ActionRiskDescriptionModal.updateCharacterCount.bind(null, riskDescriptionModalCharacterCount, riskDescriptionModalSaveButton), { signal });
    }
    if (riskDescriptionModalCloseButton) {
        riskDescriptionModalCloseButton.addEventListener("click", ActionRiskDescriptionModal.hideModal.bind(null, riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionModalCharacterCount, riskDescriptionPreview), { signal });
    }
    if (riskDescriptionModalSaveButton) {
        riskDescriptionModalSaveButton.addEventListener("click", ActionRiskDescriptionModal.saveDescription.bind(null, riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionPreview), { signal });
    }
}

/**
 * Función que limpia la vista del formulario de reporte (aborta los eventos asociados a los elementos de la vista).
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 1.0
 * @since 2026/03/13
 * @date 2026/03/13
 */
const cleanView = () => {
    if (controller) {
        controller.abort();
        controller = null;
    }
    ActionReport.uploadedArchives = [];
}

export { mountView, cleanView }