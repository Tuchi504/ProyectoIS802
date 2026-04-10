import { validateDocumentFile, validateImageFile, validateVideoFile, validateAudioFile } from "../utils/files-validators.js";
import { isDescription } from "../utils/text-validators.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { renderSuccessModal } from "../utils/SuccessModal.js";
import { convertUTCToHondurasTime } from "../utils/time-helper.js";

/**
 * Clase que representa al contenido de la pestaña o tab de registro o visualización de la solución del caso en cuestión.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/04/01
 * @date 2026/04/08
 */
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

        this.caseId = null;
        this.solutionEvidences = [];
        this.apiUrlCaseSolutionPost = null;
    }

    /**
     * Método que se ejecuta cuando el componente se inserta al DOM.
     */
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
        this.apiUrlCaseSolutionPost = this.getAttribute("data-api-url-case-solution-post");

        this.style.display = "contents";

        this.innerHTML = `
<div class="d-flex flex-column h-100 w-100">
    <div class="flex-grow-1 overflow-y-auto pe-2">
        <div class="row m-0 w-100">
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
</div>
        `;
        this.querySelector(`#${this.fileInputId}`).addEventListener("change", this.showFiles.bind(this));
        this.querySelector(`#${this.imageInputId}`).addEventListener("change", this.showImages.bind(this));
        this.querySelector(`#${this.videoInputId}`).addEventListener("change", this.showVideos.bind(this));
        this.querySelector(`#${this.audioInputId}`).addEventListener("change", this.showAudios.bind(this));

        this.querySelector(`#${this.registerCaseSolutionButtonId}`).addEventListener("click", this.registerCaseSolution.bind(this));
    }

    /**
     * Método que crea una lista donde se puede visualizar a las evidencias de solución del caso.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/08
     * @param {Array<Object>} evidences Array con información de las evidencias de solución del caso.
     * @returns {string} HTML de la lista de evidencias de solución del caso.
     */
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
        
        return evidencesListHTML;
    }

    /**
     * Método que se encarga de establecer el contenido de la pestaña basándose en varias situaciones.
     * Como ser que si el caso ya fue resuelto o no, si el caso se encuentra asignado a otro usuario, si el caso está bloqueado porque está en revisión por
     * otro analista en ese momento, etc.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/08
     * @param {Object} caseSolutionData Objeto con la información de la solución del caso.
     * @param {boolean} isCaseLocked Indica si el caso está bloqueado, es decir, si está en revisión por otro analista.
     */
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

        //Obtener el id del caso
        this.caseId = caseSolutionData.caseId;

        //Obtener la solución del caso
        const solution = caseSolutionData.solution;

        //Obtener si yo lo tengo asignado
        const isAssignedToMe = caseSolutionData.isAssignedToMe;

        //El caso está solucionado?
        if (solution && solution.userName !== null && solution.createdAt !== null && solution.description !== null && solution.evidences && solution.evidences.length !== 0) {
            //El caso está solucionado
            solutionSuccessViewContainer.classList.remove("d-none");
            solutionFormView.classList.add("d-none");
            caseNotAssignedToMeAlert.classList.add("d-none");
            solutionAlert.classList.remove("d-none");
            caseSolutionDateSpan.textContent = convertUTCToHondurasTime(solution.createdAt);
            caseSolutionUserSpan.textContent = solution.userName;
            solutionDescriptionText.textContent = solution.description;
            solutionEvidencesCountSpan.textContent = solution.evidences.length;
            solutionEvidencesContainer.innerHTML = this.createEvidencesList(solution.evidences);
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

    /**
     * Método que se encarga de resetear el contenido de la pestaña.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/07
     */
    reset() {
        const solutionSuccessViewContainer = this.querySelector(`#${this.solutionSuccessViewContainerId}`);
        const caseSolutionDateSpan = this.querySelector(`#${this.caseSolutionDateSpanId}`);
        const caseSolutionUserSpan = this.querySelector(`#${this.caseSolutionUserSpanId}`);
        const solutionDescriptionText = this.querySelector(`#${this.solutionDescriptionTextId}`);
        const solutionEvidencesCountSpan = this.querySelector(`#${this.solutionEvidencesCountSpanId}`);
        const solutionEvidencesContainer = this.querySelector(`#${this.solutionEvidencesContainerId}`);
        const solutionAlert = this.querySelector(`#${this.solutionAlertId}`);
        const caseNotAssignedToMeAlert = this.querySelector(`#${this.caseNotAssignedToMeAlertId}`);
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
        caseNotAssignedToMeAlert.classList.add("d-none");
        solutionFormView.classList.remove("d-none");
        solutionDescriptionTextarea.value = "";
        uploadedSolutionEvidencesContainer.innerHTML = "";
        fileInput.value = "";
        imageInput.value = "";
        videoInput.value = "";
        audioInput.value = "";
        registerCaseSolutionButton.disabled = true;
    }

    /**
     * Método que se encarga de mostrar en forma de fila los archivos de tipo documento seleccionados como evidencia para la solución del caso.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/07
     */
    showFiles() {
        
        //Obtener los archivos del Input de documentos
        const fileInput = this.querySelector(`#${this.fileInputId}`);

        const files = Array.from(fileInput.files);

        for (const file of files) {

            const fileExists = this.solutionEvidences.some(evidence => evidence.name === file.name);
            if (fileExists) {
                renderErrorToast(`El archivo ${file.name} ya existe en la lista.`);
                continue;
            }

            const validationResult = validateDocumentFile(file);
            if (!validationResult.isValid) {
                renderErrorToast(validationResult.message);
                continue;
            }

            //Agregar el archivo a la lista
            this.addSolutionEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-archive");
        };
        //Limpiar el input
        fileInput.value = "";
    }

    /**
     * Método que se encarga de mostrar en forma de fila las imágenes seleccionadas como evidencia para la solución del caso.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/07
     */
    async showImages() {
        
        //Obtener los archivos del Input de imágenes
        const imageInput = this.querySelector(`#${this.imageInputId}`);

        const files = Array.from(imageInput.files);

        for (const file of files) {

            const fileExists = this.solutionEvidences.some(evidence => evidence.name === file.name);
            if (fileExists) {
                renderErrorToast(`El archivo ${file.name} ya existe en la lista.`);
                continue;
            }

            const validationResult = await validateImageFile(file);
            if (!validationResult.isValid) {
                renderErrorToast(validationResult.message);
                continue;
            }

            //Agregar el archivo a la lista
            this.addSolutionEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-image");
        };
        //Limpiar el input
        imageInput.value = "";
    }

    /**
     * Método que se encarga de mostrar en forma de fila los videos seleccionados como evidencia para la solución del caso.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/07
     */
    async showVideos() {
        
        //Obtener los archivos del Input de imágenes
        const videoInput = this.querySelector(`#${this.videoInputId}`);

        const files = Array.from(videoInput.files);

        for (const file of files) {

            const fileExists = this.solutionEvidences.some(evidence => evidence.name === file.name);
            if (fileExists) {
                renderErrorToast(`El archivo ${file.name} ya existe en la lista.`);
                continue;
            }

            const validationResult = await validateVideoFile(file);
            if (!validationResult.isValid) {
                renderErrorToast(validationResult.message);
                continue;
            }

            //Agregar el archivo a la lista
            this.addSolutionEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-camera-video");
        };
        //Limpiar el input
        videoInput.value = "";
    }

    /**
     * Método que se encarga de mostrar en forma de fila los audios seleccionados como evidencia para la solución del caso.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/07
     */
    async showAudios() {
        
        //Obtener los archivos del Input de imágenes
        const audioInput = this.querySelector(`#${this.audioInputId}`);

        const files = Array.from(audioInput.files);

        for (const file of files) {

            const fileExists = this.solutionEvidences.some(evidence => evidence.name === file.name);
            if (fileExists) {
                renderErrorToast(`El archivo ${file.name} ya existe en la lista.`);
                continue;
            }

            const validationResult = await validateAudioFile(file);
            if (!validationResult.isValid) {
                renderErrorToast(validationResult.message);
                continue;
            }

            //Agregar el archivo a la lista
            this.addSolutionEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-file-earmark-music");
        };
        //Limpiar el input
        audioInput.value = "";
    }

    /**
     * Método que se encarga de renderizar los archivos como filas en el contenedor de evidencias.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/04/01
     * @date 2026/04/07
     * @param {*} file 
     * @param {*} iconClass 
     */
    renderArchiveElement(file, iconClass) {
        const archiveElement = document.createElement("archive-item");
        archiveElement.setAttribute("data-file-name", file.name);
        archiveElement.setAttribute("data-archive-item-id", `archive-item-${this.solutionEvidences.length}`);
        archiveElement.setAttribute("data-icon-class", iconClass);
        archiveElement.setAttribute("data-delete-evidence-button-id", `delete-evidence-button-${this.solutionEvidences.length}`);

        const evidencesContainer = this.querySelector(`#${this.uploadedSolutionEvidencesContainerId}`);
        evidencesContainer.appendChild(archiveElement);

        const deleteEvidenceButton = this.querySelector(`#delete-evidence-button-${this.solutionEvidences.length}`);
        deleteEvidenceButton.disabled = false;
        deleteEvidenceButton.addEventListener("click", () => {
            this.removeSolutionEvidence(file);
            archiveElement.remove();
        });
    }

    /**
     * Método que se encarga de agregar un archivo a la lista de evidencias.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {File} file Archivo a agregar a la lista de evidencias.
     */
    addSolutionEvidence(file) {
        this.solutionEvidences.push(file);
    }

    /**
     * Método que se encarga de eliminar un archivo de la lista de evidencias.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     * @param {File} file Archivo a eliminar de la lista de evidencias.
     */
    removeSolutionEvidence(file) {
        this.solutionEvidences.splice(this.solutionEvidences.indexOf(file), 1);
    }

    /**
     * Método que se encarga de enviar la petición al backend para registrar la solución del caso.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/01
     * @date 2026/04/01
     */
    async registerCaseSolution() {
        const registerCaseSolutionButton = this.querySelector(`#${this.registerCaseSolutionButtonId}`);

        registerCaseSolutionButton.disabled = true;

        const registerCaseSolutionButtonInnerHTML = registerCaseSolutionButton.innerHTML;

        registerCaseSolutionButton.innerHTML = `
<span class="spinner-border spinner-border-sm"></span>
Registrando solución...
            `;

        const solutionDescription = this.querySelector(`#${this.solutionDescriptionTextareaId}`).value;
        const solutionEvidences = this.solutionEvidences;

        //Validaciones
        if (solutionDescription.trim() === "" || !isDescription(solutionDescription)) {
            renderErrorToast("La descripción de la solución es inválida");
            registerCaseSolutionButton.disabled = false;
            registerCaseSolutionButton.innerHTML = registerCaseSolutionButtonInnerHTML;
            return;
        }

        if (solutionEvidences.length === 0) {
            renderErrorToast("Debe agregar al menos una evidencia");
            registerCaseSolutionButton.disabled = false;
            registerCaseSolutionButton.innerHTML = registerCaseSolutionButtonInnerHTML;
            return;
        }

        //Preparación de los datos
        const formData = new FormData();
        formData.append("idCase", this.caseId);
        formData.append("description", solutionDescription);
        solutionEvidences.forEach(evidence => {
            formData.append("evidences[]", evidence);
        });

        //Envío de datos
        try {

            const response = await fetch(
                this.apiUrlCaseSolutionPost,
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error(`Error al registrar la solución del caso: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al registrar la solución del caso: ${responseData.message}`);
            }

            renderSuccessModal("Solución registrada exitosamente!", "La solución del caso se ha registrado exitosamente!");
            registerCaseSolutionButton.disabled = false;
            registerCaseSolutionButton.innerHTML = registerCaseSolutionButtonInnerHTML;

            document.dispatchEvent(
                new CustomEvent("case-solution-registered",
                    {
                        bubbles: true,
                        composed: true,
                        detail: {
                            caseId: this.caseId
                        }
                    }
                )
            );
        } catch (error) {
            renderErrorToast(error.message);
            registerCaseSolutionButton.disabled = false;
            registerCaseSolutionButton.innerHTML = registerCaseSolutionButtonInnerHTML;
        }
    }
}

/**
 * Función que se encarga de resgistrar el custom element en el DOM.
 */
const registerCaseSolutionForm = () => {
    customElements.define("case-solution-form", CaseSolutionForm);
}

export { registerCaseSolutionForm };