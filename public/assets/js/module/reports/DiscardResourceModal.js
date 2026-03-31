import { renderErrorToast } from "../utils/ErrorToast.js";
import { renderSuccessModal } from "../utils/SuccessModal.js";
import { isDescription } from "../utils/validators.js";

class DiscardResourceModal extends HTMLElement {

    constructor() {
        super();
    }

    connectedCallback() {

        this.modalId = this.getAttribute("data-modal-id");
        this.modalTitleText = this.getAttribute("data-modal-title-text");
        this.justificationTextareaId = this.getAttribute("data-justification-textarea-id");
        this.evidencesContainerId = this.getAttribute("data-evidences-container-id");
        this.fileInputId = this.getAttribute('data-file-input-id');
        this.imageInputId = this.getAttribute('data-image-input-id');
        this.videoInputId = this.getAttribute('data-video-input-id');
        this.audioInputId = this.getAttribute('data-audio-input-id');
        this.discardButtonId = this.getAttribute("data-discard-button-id");
        this.resourceToDiscard = this.getAttribute("data-resource-to-discard");
        this.resourceId = this.getAttribute("data-resource-id");
        this.apiUrlDiscardResource = this.getAttribute("data-api-url-discard-resource");

        this.evidences = [];

        this.innerHTML = `
<div id="${this.modalId}" class="modal fade" tabindex="-1">
    <div class="modal-dialog">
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
</div>
        `;
    }

    validateFile(file) {
        //TODO   
    }

    validateImage(image) {
        //TODO   
    }

    validateVideo(video) {
        //TODO   
    }

    validateAudio(audio) {
        //TODO   
    }

    showFiles() {
        
        //Obtener los archivos del Input de documentos
        const fileInput = this.querySelector(`#${this.fileInputId}`);

        Array.from(fileInput.files).forEach(file => {

            //TODO: Validaciones

            //Agregar el archivo a la lista
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-archive");
        });
        //Limpiar el input
        fileInput.value = "";
    }

    showImages() {
        
        //Obtener los archivos del Input de imágenes
        const imageInput = this.querySelector(`#${this.imageInputId}`);

        Array.from(imageInput.files).forEach(file => {

            //TODO: Validaciones

            //Agregar el archivo a la lista
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-image");
        });
        //Limpiar el input
        imageInput.value = "";
    }

    showVideos() {
        
        //Obtener los archivos del Input de imágenes
        const videoInput = this.querySelector(`#${this.videoInputId}`);

        Array.from(videoInput.files).forEach(file => {

            //TODO: Validaciones

            //Agregar el archivo a la lista
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-camera-video");
        });
        //Limpiar el input
        videoInput.value = "";
    }

    showAudios() {
        
        //Obtener los archivos del Input de imágenes
        const audioInput = this.querySelector(`#${this.audioInputId}`);

        Array.from(audioInput.files).forEach(file => {

            //TODO: Validaciones

            //Agregar el archivo a la lista
            this.addEvidence(file);

            //Mostrar el archivo
            this.renderArchiveElement(file, "bi-file-earmark-music");
        });
        //Limpiar el input
        audioInput.value = "";
    }

    renderArchiveElement(file, iconClass) {
        const archiveElement = document.createElement("archive-item");
        archiveElement.setAttribute("data-file-name", file.name);
        archiveElement.setAttribute("data-archive-item-id", `archive-item-${this.evidences.length}`);
        archiveElement.setAttribute("data-icon-class", iconClass);
        archiveElement.setAttribute("data-delete-evidence-button-id", `delete-evidence-button-${this.evidences.length}`);

        this.querySelector(`#${this.evidencesContainerId}`).appendChild(archiveElement);

        const deleteEvidenceButton = this.querySelector(`#delete-evidence-button-${this.evidences.length}`);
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

        //Obtención de los datos a enviar
        const justification = this.querySelector(`#${this.justificationTextareaId}`).value;
        const evidences = this.evidences;

        //Validaciones
        if (!isDescription(justification)) {
            renderErrorToast("La justificación es inválida");
            return;
        }

        if (evidences.length === 0) {
            renderErrorToast("Debe agregar al menos una evidencia");
            return;
        }

        //Preparación de los datos
        const formData = new FormData();
        formData.append("justification", justification);
        evidences.forEach(evidence => {
            formData.append("evidences[]", evidence);
        }); 

        //Envío de datos
        try {
            const response = await fetch(
                `${this.apiUrlDiscardResource}`,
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

            renderSuccessModal("Recurso descartado exitosamente","El recurso ha sido descartado exitosamente!");

            if (this.resourceToDiscard === "report") {
                document.dispatchEvent(
                    new CustomEvent("report-discarded", {
                        bubbles: true,
                        composed: true,
                        detail: {
                            reportId: this.resourceId
                        }
                    })
                );
            } else if (this.resourceToDiscard === "evidence") {
                document.dispatchEvent(
                    new CustomEvent("evidence-discarded", {
                        bubbles: true,
                        composed: true,
                        detail: {
                            evidenceId: this.resourceId
                        }
                    })
                );
            }

            const modalInstance = bootstrap.Modal.getInstance(this.querySelector(`#${this.modalId}`));
            modalInstance.hide();
            
        } catch (error) {
            console.error(error);
            renderErrorToast("Error al descartar el recurso");
        }
    }
}

const registerDiscardResourceModal = () => {

    customElements.define("discard-resource-modal", DiscardResourceModal);
}

export { registerDiscardResourceModal };