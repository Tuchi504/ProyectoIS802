class CaseSolutionForm extends HTMLElement {

    constructor() {
        super();
        this.solutionSuccessViewContainerId = null;
        this.caseSolutionDateSpanId = null;
        this.caseSolutionUserSpanId = null;
        this.solutionDescriptionTextId = null;
        this.solutionEvidencesCountSpanId = null;
        this.solutionEvidencesContainerId = null;
        this.caseNotAssignedToMeAlertId = null;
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
        this.caseNotAssignedToMeAlertId = this.getAttribute("data-case-not-assigned-to-me-alert-id");
        this.solutionAlertId = this.getAttribute("data-solution-alert-id");
        this.solutionFormViewId = this.getAttribute("data-solution-form-view-id");
        this.solutionDescriptionTextareaId = this.getAttribute("data-solution-description-textarea-id");
        this.uploadedSolutionEvidencesContainerId = this.getAttribute("data-uploaded-solution-evidences-container-id");
        this.fileInputId = this.getAttribute("data-file-input-id");
        this.imageInputId = this.getAttribute("data-image-input-id");
        this.videoInputId = this.getAttribute("data-video-input-id");
        this.audioInputId = this.getAttribute("data-audio-input-id");
        this.registerCaseSolutionButtonId = this.getAttribute("data-register-case-solution-button-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="row g-4">
    <div class="col-12 col-xl-9 mx-auto">
        <div id="${this.caseNotAssignedToMeAlertId}">
            <div class="alert alert-danger d-flex align-items-center mb-4 shadow-sm" role="alert">
                <div>
                    <h5 class="alert-heading fw-bold mb-1">Caso No Solucionado</h5>
                    <p class="mb-0 text-dark">No puedes solucionar el caso porque no lo tienes asignado.</p>
                </div>
            </div>
        </div>
        <div id="${this.solutionSuccessViewContainerId}">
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
            <div id="${this.solutionEvidencesContainerId}" class="row g-3 justify-content-center">
            </div>
        </div>
        <div id="${this.solutionFormViewId}">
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

    createEvidencesList(evidences) {
        let evidencesListHTML = "";

        evidences.forEach(evidence => {
            
            const url = evidence.url;
            const mimeType = evidence.mimeType;

            let mediaElement = "";

            if (mimeType.startsWith("image/")) {
                mediaElement = `
<a class="image-evidence d-block w-100 h-100" href="${url}" target="_blank">
    <img src="${url}" alt="Evidencia" class="w-100 h-100" loading="lazy">
</a>
                `;
            } else if (mimeType.startsWith("video/")) {
                mediaElement = `<video src="${url}" class="video-evidence w-100 h-100 rounded-0" controls></video>`;
            } else if (mimeType.startsWith("audio/")) {
                mediaElement = `<audio src="${url}" class="audio-evidence w-100 rounded-0" controls></audio>`;
            } else {
                mediaElement = `
<div class="text-center w-100 p-3">
    <div class="file-evidence fw-bold text-secondary mb-2"><i class="bi bi-file-earmark"></i></div>
    <a href="${url}" target="_blank" class="btn btn-sm btn-outline-primary stretched-link w-100 text-truncate">Ver Archivo</a>
</div>
                `;
            }

            evidencesListHTML += `
<div class="col-12 col-sm-6 col-md-6 col-lg-4">
    <div class="card h-100 border rounded shadow-sm overflow-hidden d-flex flex-column">
        <div class="evidence-card-media position-relative">
            ${mediaElement}
        </div>
    </div>
</div>
            `;
        });
    }

    setContent(caseSolutionData, isCaseLocked) {

        //Obtener los elementos a ser llenados dinámicamente
        const solutionSuccessViewContainer = this.querySelector(`#${this.solutionSuccessViewContainerId}`);
        const caseSolutionDateSpan = this.querySelector(`#${this.caseSolutionDateSpanId}`);
        const caseSolutionUserSpan = this.querySelector(`#${this.caseSolutionUserSpanId}`);
        const solutionDescriptionText = this.querySelector(`#${this.solutionDescriptionTextId}`);
        const solutionEvidencesCountSpan = this.querySelector(`#${this.solutionEvidencesCountSpanId}`);
        const solutionEvidencesContainer = this.querySelector(`#${this.solutionEvidencesContainerId}`);
        const caseNotAssignedToMeAlert = this.querySelector(`#${this.caseNotAssignedToMeAlertId}`);
        const solutionAlert = this.querySelector(`#${this.solutionAlertId}`);
        const solutionFormView = this.querySelector(`#${this.solutionFormViewId}`);
        const solutionDescriptionTextarea = this.querySelector(`#${this.solutionDescriptionTextareaId}`);
        const uploadedSolutionEvidencesContainer = this.querySelector(`#${this.uploadedSolutionEvidencesContainerId}`);
        const fileInput = this.querySelector(`#${this.fileInputId}`);
        const imageInput = this.querySelector(`#${this.imageInputId}`);
        const videoInput = this.querySelector(`#${this.videoInputId}`);
        const audioInput = this.querySelector(`#${this.audioInputId}`);
        const registerCaseSolutionButton = this.querySelector(`#${this.registerCaseSolutionButtonId}`);
        console.log(registerCaseSolutionButton);

        //Obtener la solución del caso
        const solution = caseSolutionData.solution;

        //Obtener si yo lo tengo asignado
        const isAssignedToMe = caseSolutionData.isAssignedToMe;

        //El caso está solucionado?
        if (solution.userName !== null && solution.createdAt !== null && solution.description !== null && solution.evidences.length !== 0) {
            //El caso está solucionado
            solutionSuccessViewContainer.classList.remove("d-none");
            solutionFormView.classList.add("d-none");
            caseNotAssignedToMeAlert.classList.add("d-none");
            solutionAlert.classList.remove("d-none");
            caseSolutionDateSpan.textContent = convertUTCToHondurasTime(solution.createdAt);
            caseSolutionUserSpan.textContent = solution.userName;
            solutionDescriptionText.textContent = solution.description;
            solutionEvidencesCountSpan.textContent = solution.evidences.length;
            solutionEvidencesContainer.innerHTML = "";
            solutionEvidencesContainer.appendChild(this.createEvidencesList(solution.evidences));
        } else {

            if (isAssignedToMe) {
                //El caso no está solucionado y yo lo tengo asignado
                solutionSuccessViewContainer.classList.add("d-none");
                solutionFormView.classList.remove("d-none");
                solutionAlert.classList.add("d-none");
                caseNotAssignedToMeAlert.classList.add("d-none");
                solutionDescriptionTextarea.value = "";
                uploadedSolutionEvidencesContainer.innerHTML = "";
                fileInput.value = "";
                imageInput.value = "";
                videoInput.value = "";
                audioInput.value = "";

                if (isCaseLocked) {
                    //El caso está en revisión por otro usuario (otro analista)
                    solutionDescriptionTextarea.disabled = true;
                    fileInput.disabled = true;
                    imageInput.disabled = true;
                    videoInput.disabled = true;
                    audioInput.disabled = true;
                    registerCaseSolutionButton.disabled = true;
                } else {
                    //El caso no está en revisión por otro usuario (otro analista)
                    solutionDescriptionTextarea.disabled = false;
                    fileInput.disabled = false;
                    imageInput.disabled = false;
                    videoInput.disabled = false;
                    audioInput.disabled = false;
                    registerCaseSolutionButton.disabled = false;
                }
            } else {
                //El caso no está solucionado y yo no lo tengo asignado
                solutionSuccessViewContainer.classList.add("d-none");
                solutionFormView.classList.add("d-none");
                solutionAlert.classList.add("d-none");
                caseNotAssignedToMeAlert.classList.remove("d-none");
            }
        }
    }

    reset() {
        const solutionSuccessViewContainer = this.querySelector(`#${this.solutionSuccessViewContainerId}`);
        const caseSolutionDateSpan = this.querySelector(`#${this.caseSolutionDateSpanId}`);
        const caseSolutionUserSpan = this.querySelector(`#${this.caseSolutionUserSpanId}`);
        const solutionDescriptionText = this.querySelector(`#${this.solutionDescriptionTextId}`);
        const solutionEvidencesCountSpan = this.querySelector(`#${this.solutionEvidencesCountSpanId}`);
        const solutionEvidencesContainer = this.querySelector(`#${this.solutionEvidencesContainerId}`);
        const solutionAlert = this.querySelector(`#${this.solutionAlertId}`);
        const solutionFormView = this.querySelector(`#${this.solutionFormViewId}`);
        const solutionDescriptionTextarea = this.querySelector(`#${this.solutionDescriptionTextareaId}`);
        const uploadedSolutionEvidencesContainer = this.querySelector(`#${this.uploadedSolutionEvidencesContainerId}`);
        const fileInput = this.querySelector(`#${this.fileInputId}`);
        const imageInput = this.querySelector(`#${this.imageInputId}`);
        const videoInput = this.querySelector(`#${this.videoInputId}`);
        const audioInput = this.querySelector(`#${this.audioInputId}`);
        const registerCaseSolutionButton = this.querySelector(`#${this.registerCaseSolutionButtonId}`);

        solutionSuccessViewContainer.classList.add("d-none");
        caseSolutionDateSpan.textContent = "";
        caseSolutionUserSpan.textContent = "";
        solutionDescriptionText.textContent = "";
        solutionEvidencesCountSpan.textContent = "0";
        solutionEvidencesContainer.innerHTML = "";
        solutionAlert.classList.add("d-none");
        solutionFormView.classList.remove("d-none");
        solutionDescriptionTextarea.value = "";
        uploadedSolutionEvidencesContainer.innerHTML = "";
        fileInput.value = "";
        imageInput.value = "";
        videoInput.value = "";
        audioInput.value = "";
        registerCaseSolutionButton.disabled = true;
    }
}

const registerCaseSolutionForm = () => {
    customElements.define("case-solution-form", CaseSolutionForm);
}

export { registerCaseSolutionForm };