/**
 * Clase que representa el formulario de reporte.
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 4.0
 * @since 2026/02/28
 * @date 2026/03/13
 */
class ReportForm extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    async connectedCallback() {

        const reportFormContainerId = this.getAttribute('data-report-form-container-id');
        const reportsPostApiURL = this.getAttribute('data-api-url-reports-post');
        const reportEvidencesPostApiUrl = this.getAttribute('data-api-url-report-evidences-post');
        const deleteEvidenceApiUrl = this.getAttribute('data-api-url-delete-evidence');
        const riskTypesContainerId = this.getAttribute('data-risk-types-container-id');
        const riskDescriptionModalButtonId = this.getAttribute('data-risk-description-modal-button-id');
        const riskDescriptionPreviewId = this.getAttribute('data-risk-description-preview-id');
        const filesContainerId = this.getAttribute('data-files-container-id');
        const fileInputId = this.getAttribute('data-file-input-id');
        const imageInputId = this.getAttribute('data-image-input-id');
        const videoInputId = this.getAttribute('data-video-input-id');
        const audioInputId = this.getAttribute('data-audio-input-id');
        const sendReportButtonId = this.getAttribute('data-send-report-button-id');
        const step1ContainerId = this.getAttribute('data-step1-container-id');
        const step2ContainerId = this.getAttribute('data-step2-container-id');
        const nextStepButtonId = this.getAttribute('data-next-step-button-id');
        const backStepButtonId = this.getAttribute('data-back-step-button-id');

        this.innerHTML = `
<div class="w-100 form-outer-wrapper">
    <div data-api-url-reports-post="${reportsPostApiURL}" data-api-url-report-evidences-post="${reportEvidencesPostApiUrl}" data-api-url-delete-evidence="${deleteEvidenceApiUrl}" id="${reportFormContainerId}" class="border rounded-3 shadow-sm p-3 bg-white">
        <!-- PASO 1 -->
        <div id="${step1ContainerId}" class="d-flex flex-column flex-grow-1 w-100">
            <div class="text-center mb-2">
                <h2 class="h4 fw-bold mb-0">Reporte Anónimo</h2>
                <span class="badge bg-secondary mb-2">Paso 1 de 2</span>
            </div>
            <p class="small fw-bold mb-2">Selecciona un tipo de riesgo:</p>
            <div id="${riskTypesContainerId}" class="risk-types-grid mb-2"></div>
            <div class="d-flex justify-content-end mt-auto pt-3">
                <button id="${nextStepButtonId}" type="button" class="btn btn-primary px-4" disabled>Siguiente <i class="bi bi-arrow-right ms-1"></i></button>
            </div>
        </div>
        <div id="${step2ContainerId}" class="d-none flex-column flex-grow-1 w-100">
            <div class="text-center mb-2">
                <h2 class="h4 fw-bold mb-0">Detalles y Evidencias</h2>
                <span class="badge bg-secondary mb-2">Paso 2 de 2</span>
            </div>
            <div class="text-center mb-2">
                <button id="${riskDescriptionModalButtonId}" class="btn btn-sm btn-outline-secondary w-100"><i class="bi bi-pencil-square"></i> Ingresar descripción (opcional)</button>
                <div class="text-start mt-1">
                    <p id="${riskDescriptionPreviewId}" class="small mb-1 text-muted fst-italic"></p>
                </div>
            </div>
            <div class="files-wrapper d-flex flex-column flex-grow-1 mb-3">
                <p class="small fw-bold mb-1">Evidencias:</p>
                <div id="${filesContainerId}" class="border border-1 rounded p-2 shadow-sm overflow-auto flex-grow-1"></div>
            </div>
            <p class="small mb-1 text-center text-muted">Añadir nueva evidencia:</p>
            <div class="d-flex justify-content-evenly w-100 mb-2 bg-light p-2 rounded">
                <div class="buttons evidence-input shadow-sm">
                    <label for="${fileInputId}" class="bi bi-upload fs-5 cursor-pointer m-0">
                        <input type="file" id="${fileInputId}" accept=".pdf,.doc,.docx,.txt,.odf" multiple hidden>
                    </label>
                </div>
                <div class="buttons evidence-input shadow-sm">
                    <label for="${imageInputId}" class="bi bi-camera fs-5 cursor-pointer m-0">
                        <input type="file" id="${imageInputId}" accept="image/*" capture="environment" multiple hidden>
                    </label>
                </div>
                <div class="buttons evidence-input shadow-sm">
                    <label for="${videoInputId}" class="bi bi-camera-video fs-5 cursor-pointer m-0">
                        <input type="file" id="${videoInputId}" accept="video/*" capture="environment" multiple hidden>
                    </label>
                </div>
                <div class="buttons evidence-input shadow-sm">
                    <label for="${audioInputId}" class="bi bi-mic fs-5 cursor-pointer m-0">
                        <input type="file" id="${audioInputId}" accept="audio/*" capture="user" multiple hidden>
                    </label>
                </div>
            </div>
            <div class="d-flex justify-content-between gap-2 mt-auto pt-3">
                <button id="${backStepButtonId}" type="button" class="btn btn-outline-secondary px-4"><i class="bi bi-arrow-left me-1"></i> Atrás</button>
                <button id="${sendReportButtonId}" type="submit" class="btn btn-primary px-4">Enviar reporte <i class="bi bi-send ms-1"></i></button>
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
 * @version 4.0
 * @since 2026/02/28
 * @date 2026/03/13
 */
const registerReportForm = async () => {

    customElements.define('report-form', ReportForm);
}

export { registerReportForm };