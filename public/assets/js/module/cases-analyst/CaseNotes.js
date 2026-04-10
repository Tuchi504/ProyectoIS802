import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import { isDescription } from "../utils/text-validators.js";
import { renderErrorToast } from "../utils/ErrorToast.js";

/**
 * Clase que representa al contenido de la pestaña o tab de Seguimiento de la vista individual de un caso.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/07
 * @date 2026/04/08
 */
class CaseNotes extends HTMLElement {

    constructor() {
        super();
        this.caseNotesContainerId = null;
        this.caseNotesAlertId = null;
        this.newCaseNoteTextareaId = null;
        this.apiUrlAddCaseNotePost = null;
        this.submitNoteButtonId = null;
    }

    /**
     * Método que se ejecuta cunado el componente es insertado en el DOM.
     */
    connectedCallback() {

        this.caseNotesContainerId = this.getAttribute("data-case-notes-container-id");
        this.caseNotesAlertId = this.getAttribute("data-case-notes-alert-id");
        this.newCaseNoteTextareaId = this.getAttribute("data-new-case-note-textarea-id");
        this.apiUrlAddCaseNotePost = this.getAttribute("data-api-url-add-case-note-post");
        this.submitNoteButtonId = this.getAttribute("data-submit-note-button-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="d-flex flex-column h-100">
    <div class="flex-grow-1 overflow-y-auto pe-3 ms-3 ps-4 position-relative border-2 border-primary" id="${this.caseNotesContainerId}">
    </div>
    <div class="mt-4 pt-3 bg-white flex-shrink-0">
        <div id="${this.caseNotesAlertId}" class="alert alert-info d-none" role="alert">
            El caso está en revisión, no se pueden añadir notas en este momento.
        </div>
        <div>
            <div class="mb-3">
                <label for="${this.newCaseNoteTextareaId}" class="form-label fw-bold text-dark d-flex align-items-center">Añadir nueva nota al caso</label>
                <textarea class="form-control" id="${this.newCaseNoteTextareaId}" rows="3" placeholder="Escribe un comentario, actualización o seguimiento del caso..." resizable="none"></textarea>
            </div>
            <div class="d-flex justify-content-end">
                <button class="btn btn-primary px-4 fw-bold shadow-sm" id="${this.submitNoteButtonId}">Enviar Nota</button>
            </div>
        </div>
    </div>
</div>
        `;
    }

    /**
     * Método que se encarga de renderizar una nota creada por el analista al contenido de la pestaña o tab de seguimiento.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {number} userId ID del usuario que creó la nota.
     * @param {string} userName Nombre del usuario que creó la nota.
     * @param {string} noteCreatedAt Fecha y hora en que se creó la nota.
     * @param {string} noteContent Contenido de la nota.
     */
    addCreatedNote(userId, userName, noteCreatedAt, noteContent) {
        const caseNotesContainer = this.querySelector(`#${this.caseNotesContainerId}`);
        caseNotesContainer.innerHTML += `
<div class="position-relative mb-4">
    <div class="d-flex justify-content-between mb-1 align-items-center">
        <span class="fw-bold text-dark">#${userId} ${userName}</span>
        <small class="text-secondary fw-medium">${convertUTCToHondurasTime(noteCreatedAt)}</small>
    </div>
    <div class="p-3 bg-white border rounded shadow-sm text-dark mt-2">
        ${noteContent}
    </div>
</div>
        `;
    }

    /**
     * Método que se encarga de establecer el listener del botón de enviar nota, haciendo que se encargue de enviar la petición para guardar la nota.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {HTMLButtonElement} submitNoteButton Botón de enviar nota.
     * @param {number} caseId ID del caso en el que se registrará la nota.
     */
    setListenerSubmitNoteButton(submitNoteButton, caseId) {
        submitNoteButton.addEventListener("click", async () => {
            
            submitNoteButton.disabled = true;

            const submitNoteButtonInnerHTML = submitNoteButton.innerHTML;

            submitNoteButton.innerHTML = `
<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
Enviando...
            `;

            const newCaseNoteTextarea = this.querySelector(`#${this.newCaseNoteTextareaId}`);

            const caseNoteContent = newCaseNoteTextarea.value;

            if (caseNoteContent === null || caseNoteContent === "" || !isDescription(caseNoteContent)) {
                renderErrorToast("Nota no válida!");
                submitNoteButton.innerHTML = submitNoteButtonInnerHTML;
                submitNoteButton.disabled = false;
                return;
            }

            const caseNote = {
                idCase: caseId,
                note: caseNoteContent
            };
            try {
                const response = await fetch(this.apiUrlAddCaseNotePost, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(caseNote),
                });

                if (!response.ok) {
                    throw new Error(`Error al agregar la nota: ${response.status} ${response.statusText}`);   
                }
                
                const responseData = await response.json();

                if (!responseData.status) {
                    throw new Error(responseData.message);
                }

                const userId = responseData.idUser;
                const userName = responseData.userName;
                const noteCreatedAt = responseData.created_at;

                this.addCreatedNote(userId, userName, noteCreatedAt, caseNoteContent);
                
                submitNoteButton.innerHTML = submitNoteButtonInnerHTML;
                submitNoteButton.disabled = false;

                newCaseNoteTextarea.value = "";
                
            } catch (error) {
                renderErrorToast("Error al agregar la nota!");
                submitNoteButton.innerHTML = submitNoteButtonInnerHTML;
                submitNoteButton.disabled = false;
                console.error(error);
            }
        });
    }

    /**
     * Método que se encarga de establecer el contenido de la pestaña o tab de seguimiento, mandando a agregar las notas creadas y bloqueando interfaz de acuerdo
     * a si el caso está en revisión o no por otro analista en ese momento.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {object} caseNotesData Datos de las notas del caso.
     * @param {boolean} isCaseLocked Indica si el caso está bloqueado.
     */
    setContent(caseNotesData, isCaseLocked) {

        //Obtener los elementos a ser llenados dinámicamente
        const caseNotesAlert = this.querySelector(`#${this.caseNotesAlertId}`);
        const caseNotesContainer = this.querySelector(`#${this.caseNotesContainerId}`);
        const newCaseNoteTextarea = this.querySelector(`#${this.newCaseNoteTextareaId}`);
        const submitNoteButton = this.querySelector(`#${this.submitNoteButtonId}`);

        //Ordenar notas por fecha (la más vieja primero)
        const sortedCaseNotesData = Array.from(caseNotesData.caseNotes).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

        if (sortedCaseNotesData.length != 0) {

            caseNotesContainer.innerHTML = "";
        }

        sortedCaseNotesData.forEach(caseNote => {

            const userId = caseNote.userId;
            const userName = caseNote.userName;
            const noteContent = caseNote.content;
            const createdAt = caseNote.createdAt;

            this.addCreatedNote(userId, userName, createdAt, noteContent);
        });

        if (isCaseLocked) {
            caseNotesAlert.classList.remove("d-none");
            newCaseNoteTextarea.disabled = true;
            submitNoteButton.disabled = true;
        } else {
            submitNoteButton.disabled = false;
            this.setListenerSubmitNoteButton(submitNoteButton, caseNotesData.caseId);
        }
    }

    /**
     * Método que se encarga de resetear el contenido de la pestaña o tab de seguimiento.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @date 2026/04/07
     */
    reset() {
        const caseNotesContainer = this.querySelector(`#${this.caseNotesContainerId}`);
        const caseNotesAlert = this.querySelector(`#${this.caseNotesAlertId}`);
        const newCaseNoteTextarea = this.querySelector(`#${this.newCaseNoteTextareaId}`);
        const submitNoteButton = this.querySelector(`#${this.submitNoteButtonId}`);

        caseNotesContainer.innerHTML = `
<div class="alert alert-info d-flex align-items-center mb-4 shadow-sm" role="alert">
    <div>
        <h6 class="alert-heading fw-bold mb-1">No hay notas</h6>
        <p class="mb-0 text-dark">No se han añadido notas al caso aún.</p>
    </div>
</div>
        `;
        caseNotesAlert.classList.add("d-none");
        newCaseNoteTextarea.value = "";
        submitNoteButton.disabled = true;
    }
}

/**
 * Función que se encarga de registrar el custom element en el DOM.
 */
const registerCaseNotes = () => {
    customElements.define("case-notes", CaseNotes);
}

export { registerCaseNotes };