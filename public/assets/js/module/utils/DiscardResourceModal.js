import { renderErrorToast } from "./ErrorToast.js";
import { renderSuccessModal } from "./SuccessModal.js";
import { isDescription } from "./text-validators.js";
import { validateDocumentFile, validateImageFile, validateVideoFile, validateAudioFile } from "./files-validators.js";

class DiscardResourceModal extends HTMLElement {

    constructor() {
        super();
    }

    connectedCallback() {

        this.modalId = this.getAttribute("data-modal-id");
        this.modalTitleText = this.getAttribute("data-modal-title-text");
        this.justificationTextareaId = this.getAttribute("data-justification-textarea-id");
        this.evidencesContainerId = this.getAttribute("data-evidences-container-id");
        this.fileInputId = this.getAttribute("data-file-input-id");
        this.imageInputId = this.getAttribute("data-image-input-id");
        this.videoInputId = this.getAttribute("data-video-input-id");
        this.audioInputId = this.getAttribute("data-audio-input-id");
        this.discardButtonId = this.getAttribute("data-discard-button-id");
        this.resourceToDiscard = this.getAttribute("data-resource-to-discard");
        this.resourceToDiscardOriginId = this.getAttribute("data-resource-origin-id");
        this.resourceToDiscardId = this.getAttribute("data-resource-id");
        this.apiUrlDiscardResource = this.getAttribute("data-api-url-discard-resource");

        this.evidences = [];

        this.innerHTML = `
<div id="${this.modalId}" class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">${this.modalTitleText}</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <div class="row">
                    <div class="col-12 mb-3">
                        <label for="${this.justificationTextareaId}" class="form-label fw-bold text-dark">Justificación:</label>
                        <textarea class="form-control" id="${this.justificationTextareaId}" rows="3"></textarea>
                    </div>
                </div>
                <div class="files-wrapper d-flex flex-column flex-grow-1 mb-3">
                    <p class="small fw-bold mb-1">Evidencias:</p>
                    <div id="${this.evidencesContainerId}" class="border border-1 rounded p-2 shadow-sm overflow-auto flex-grow-1"></div>
                </div>
                <p class="small mb-1 text-center text-muted">Agregar evidencia(s) para justificar descarte:</p>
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
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                <button type="button" class="btn btn-danger" id="${this.discardButtonId}">Descartar</button>
            </div>
        </div>
    </div>

    r
</div>
        `;

        this.querySelector(`#${this.fileInputId}`).addEventListener("change", this.showFiles.bind(this));
        this.querySelector(`#${this.imageInputId}`).addEventListener("change", this.showImages.bind(this));
        this.querySelector(`#${this.videoInputId}`).addEventListener("change", this.showVideos.bind(this));
        this.querySelector(`#${this.audioInputId}`).addEventListener("change", this.showAudios.bind(this));

        this.querySelector(`#${this.discardButtonId}`).addEventListener("click", this.discardResource.bind(this));
    }

    showFiles() {
        
        //Obtener los archivos del Input de documentos
        const fileInput = this.querySelector(`#${this.fileInputId}`);

        const files = Array.from(fileInput.files);

        for (const file of files) {

            const fileExists = this.evidences.some(evidence => evidence.name === file.name);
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
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-archive");
        };
        //Limpiar el input
        fileInput.value = "";
    }

    async showImages() {
        
        //Obtener los archivos del Input de imágenes
        const imageInput = this.querySelector(`#${this.imageInputId}`);

        const files = Array.from(imageInput.files);

        for (const file of files) {

            const fileExists = this.evidences.some(evidence => evidence.name === file.name);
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
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-image");
        };
        //Limpiar el input
        imageInput.value = "";
    }

    async showVideos() {
        
        //Obtener los archivos del Input de imágenes
        const videoInput = this.querySelector(`#${this.videoInputId}`);

        const files = Array.from(videoInput.files);

        for (const file of files) {

            const fileExists = this.evidences.some(evidence => evidence.name === file.name);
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
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-camera-video");
        };
        //Limpiar el input
        videoInput.value = "";
    }

    async showAudios() {
        
        //Obtener los archivos del Input de imágenes
        const audioInput = this.querySelector(`#${this.audioInputId}`);

        const files = Array.from(audioInput.files);

        for (const file of files) {

            const fileExists = this.evidences.some(evidence => evidence.name === file.name);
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
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-file-earmark-music");
        };
        //Limpiar el input
        audioInput.value = "";
    }

    renderArchiveElement(file, iconClass) {
        const archiveElement = document.createElement("archive-item");
        archiveElement.setAttribute("data-file-name", file.name);
        archiveElement.setAttribute("data-archive-item-id", `archive-item-${this.evidences.length}`);
        archiveElement.setAttribute("data-icon-class", iconClass);
        archiveElement.setAttribute("data-delete-evidence-button-id", `delete-evidence-button-${this.evidences.length}`);

        const evidencesContainer = this.querySelector(`#${this.evidencesContainerId}`);
        evidencesContainer.appendChild(archiveElement);

        const deleteEvidenceButton = this.querySelector(`#delete-evidence-button-${this.evidences.length}`);
        deleteEvidenceButton.disabled = false;
        deleteEvidenceButton.addEventListener("click", () => {
            this.removeEvidence(file);
            archiveElement.remove();
        });
    }

    addEvidence(file) {
        this.evidences.push(file);
    }

    removeEvidence(file) {
        this.evidences.splice(this.evidences.indexOf(file), 1);
    }

    async discardResource() {

        const discardButton = this.querySelector(`#${this.discardButtonId}`);
        const discardButtonText = discardButton.textContent;
        discardButton.disabled = true;
        discardButton.innerHTML = `
<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
Descartando...
        `;

        //Obtención de los datos a enviar
        const justification = this.querySelector(`#${this.justificationTextareaId}`).value;
        const evidences = this.evidences;

        //Validaciones
        //Si la justificación está vacía o no es válida
        if (justification.trim() === "" || !isDescription(justification)) {
            renderErrorToast("La justificación es inválida");
            discardButton.disabled = false;
            discardButton.innerHTML = discardButtonText;
            return;
        }

        //Si no hay evidencias
        if (evidences.length === 0) {
            renderErrorToast("Debe agregar al menos una evidencia");
            discardButton.disabled = false;
            discardButton.innerHTML = discardButtonText;
            return;
        }

        const resourceToDiscard = this.resourceToDiscard;
        const resourceToDiscardId = this.resourceToDiscardId;
        const resourceToDiscardOriginId = this.resourceToDiscardOriginId;

        let apiURL = "";

        //Preparación de los datos
        const formData = new FormData();

        if (resourceToDiscard === "report" && resourceToDiscardOriginId !== null) {
            //Quiere decir que descartaremos o desvincularemos un reporte de un caso.
            apiURL = this.apiUrlDiscardResource;
            
            formData.append("idCase", resourceToDiscardOriginId);
            formData.append("idReport", resourceToDiscardId);
        } else {
            //Quiere decir que descartaremos un reporte o una evidencia pero que aun nada de esto está asociado a algún caso.
            apiURL = `${this.apiUrlDiscardResource}${resourceToDiscardId}`;
        }
        //Esto es en común en ambas situaciones.
        formData.append("justification", justification);
        evidences.forEach(evidence => {
            formData.append("evidences[]", evidence);
        }); 

        //Envío de datos
        try {
            const response = await fetch(
                apiURL,
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error(`Error al descartar el recurso: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al descartar el recurso: ${responseData.message}`);
            }

            if (resourceToDiscard === "report" && resourceToDiscardOriginId !== null) {

                renderSuccessModal("Reporte desvinculado", "El reporte ha sido desvinculado exitosamente!");
            } else

            if (resourceToDiscard === "report" ) {
                    
                renderSuccessModal("Reporte descartado","El reporte ha sido descartado exitosamente!");
            } else {

                renderSuccessModal("Evidencia descartada", "La evidencia ha sido descartada exitosamente!");
            }

            discardButton.disabled = false;
            discardButton.innerHTML = discardButtonText;

            if (resourceToDiscard === "report" && resourceToDiscardOriginId !== null) {
                document.dispatchEvent(
                    new CustomEvent("report-detached",
                        {
                            bubbles: true,
                            composed: true,
                            detail: {
                                caseId: resourceToDiscardOriginId,
                                reportId: resourceToDiscardId
                            }
                        }
                    )
                );
            } else

            if (resourceToDiscard === "report") {
                document.dispatchEvent(
                    new CustomEvent("report-discarded", 
                        {
                            bubbles: true,
                            composed: true,
                            detail: {
                                reportId: resourceToDiscardId
                            }
                        }
                    )
                );

            } else
            
            if (resourceToDiscard === "evidence") {
                document.dispatchEvent(
                    new CustomEvent("evidence-discarded",
                        {
                            bubbles: true,
                            composed: true,
                            detail: {
                                evidenceId: resourceToDiscardId
                            }
                        }
                    )
                );
            }

            const modalInstance = bootstrap.Modal.getInstance(this.querySelector(`#${this.modalId}`));
            modalInstance.hide();
            
        } catch (error) {
            console.error(error);
            renderErrorToast("Error al descartar el recurso");
            discardButton.disabled = false;
            discardButton.innerHTML = discardButtonText;
        }
    }
}

const registerDiscardResourceModal = () => {

    customElements.define("discard-resource-modal", DiscardResourceModal);
}

export { registerDiscardResourceModal };