class CaseSolutionForm extends HTMLElement {

    constructor() {
        super();
        this.solutionSuccessViewContainerId = null;
        this.caseSolutionDateSpanId = null;
        this.caseSolutionUserSpanId = null;
        this.solutionDescriptionTextId = null;
        this.solutionEvidencesCountSpanId = null;
        this.solutionEvidencesContainerId = null;
        this.solutionAlertId = null;
        this.solutionFormViewId = null;
        this.solutionDescriptionTextareaId = null;
        this.uploadedSolutionEvidencesContainerId = null;
        this.fileInputId = null;
        this.imageInputId = null;
        this.videoInputId = null;
        this.audioInputId = null;
        this.registerCaseSolutionButtonId = null;
    }

    connectedCallback() {
        this.solutionSuccessViewContainerId = this.getAttribute("data-solution-success-view-container-id");
        this.caseSolutionDateSpanId = this.getAttribute("data-case-solution-date-span-id");
        this.caseSolutionUserSpanId = this.getAttribute("data-case-solution-user-span-id");
        this.solutionDescriptionTextId = this.getAttribute("data-solution-description-text-id");
        this.solutionEvidencesCountSpanId = this.getAttribute("data-solution-evidences-count-span-id");
        this.solutionEvidencesContainerId = this.getAttribute("data-solution-evidences-container-id");
        this.solutionAlertId = this.getAttribute("data-solution-alert-id");
        this.solutionFormViewId = this.getAttribute("data-solution-form-view-id");
        this.solutionDescriptionTextareaId = this.getAttribute("data-solution-description-textarea-id");
        this.uploadedSolutionEvidencesContainerId = this.getAttribute("data-uploaded-solution-evidences-container-id");
        this.fileInputId = this.getAttribute("data-file-input-id");
        this.imageInputId = this.getAttribute("data-image-input-id");
        this.videoInputId = this.getAttribute("data-video-input-id");
        this.audioInputId = this.getAttribute("data-audio-input-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="row g-4">
    <div class="col-12 col-xl-9 mx-auto">
        <div id="${this.solutionSuccessViewContainerId}" class="">
            <div class="alert alert-success d-flex align-items-center mb-4 shadow-sm" role="alert">
                <div>
                    <h5 class="alert-heading fw-bold mb-1">Caso Solucionado</h5>
                    <p class="mb-0 text-dark">Solucionado el <strong id="${this.caseSolutionDateSpanId}"></strong> por <strong id="${this.caseSolutionUserSpanId}"></strong>.</p>
                </div>
            </div>
            <div class="card border-0 shadow-sm bg-white mb-4">
                <div class="card-body p-4">
                    <h6 class="fw-bold text-success mb-3 d-flex align-items-center">
                        Descripción de la Solución
                    </h6>
                    <p class="fs-6 text-dark mb-0" id="${this.solutionDescriptionTextId}"></p>
                </div>
            </div>
            <h6 class="fw-bold mb-3 pb-2 text-dark mt-4">Evidencias Adjuntas (<span id="${this.solutionEvidencesCountSpanId}">0</span>)</h6>
            <div id="${this.solutionEvidencesContainerId}" class="row g-3">
            </div>
        </div>
        <div id="${this.solutionFormViewId}" class="d-none">
            <div id="${this.solutionAlertId}" class="alert alert-info d-none" role="alert">
                El caso está en revisión, no se pueden añadir notas en este momento.
            </div>
            <div>
                <div class="alert bg-white border-0 shadow-sm mb-4 text-dark">
                    <h6 class="fw-bold d-flex align-items-center mb-1">Registro de Solución</h6>
                    <p class="mb-0">Redacta una breve descripción de la solución y adjunta evidencias para cerrar el caso.</p>
                </div>
                <div class="card border-0 shadow-sm bg-white mb-4">
                    <div class="card-body p-4">
                        <label for="${this.solutionDescriptionTextareaId}" class="form-label fw-bold text-dark">Detalle de la resolución</label>
                        <textarea class="form-control" id="${this.solutionDescriptionTextareaId}" rows="4" placeholder="Describe los trabajos, gestiones o motivo por el que se declara exitosamente solucionado el caso..."></textarea>
                    </div>
                </div>
                <div class="card border-0 shadow-sm bg-white mb-4">
                    <div class="card-body p-4">
                        <div class="files-wrapper d-flex flex-column flex-grow-1 mb-3">
                            <p class="fw-bold mb-1">Evidencias:</p>
                            <div id="${this.uploadedSolutionEvidencesContainerId}" class="border border-1 rounded p-2 shadow-sm overflow-auto flex-grow-1"></div>
                        </div>
                        <p class="mb-1 text-center text-muted">Agregar evidencia(s) para justificar descarte:</p>
                        <div class="d-flex justify-content-evenly w-100 mb-2 bg-light p-2 rounded">
                            <div class="buttons shadow-sm">
                                <label for="${this.fileInputId}" class="bi bi-upload fs-5 cursor-pointer m-0">
                                    <input type="file" id="${this.fileInputId}" accept=".pdf,.doc,.docx,.txt,.odf" multiple hidden>
                                </label>
                            </div>
                            <div class="buttons shadow-sm">
                                <label for="${this.imageInputId}" class="bi bi-camera fs-5 cursor-pointer m-0">
                                    <input type="file" id="${this.imageInputId}" accept="image/*" capture="environment" multiple hidden>
                                </label>
                            </div>
                            <div class="buttons shadow-sm">
                                <label for="${this.videoInputId}" class="bi bi-camera-video fs-5 cursor-pointer m-0">
                                    <input type="file" id="${this.videoInputId}" accept="video/*" capture="environment" multiple hidden>
                                </label>
                            </div>
                            <div class="buttons shadow-sm">
                                <label for="${this.audioInputId}" class="bi bi-mic fs-5 cursor-pointer m-0">
                                    <input type="file" id="${this.audioInputId}" accept="audio/*" capture="user" multiple hidden>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card border-0 shadow-sm bg-white mb-4 sticky-bottom">
                    <div class="card-body p-4">
                        <div class="d-flex justify-content-center">
                            <button class="btn btn-success px-3 fw-bold shadow-sm" id="${this.registerCaseSolutionButtonId}">Registrar solución de caso</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
        `;
    }
}

const registerCaseSolutionForm = () => {
    customElements.define("case-solution-form", CaseSolutionForm);
}

export { registerCaseSolutionForm };