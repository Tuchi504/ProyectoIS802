import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import { isDescription } from "../utils/text-validators.js";
class CaseNotes extends HTMLElement {

    constructor() {
        super();
        this.caseNotesContainerId = null;
        this.caseNotesAlertId = null;
        this.newCaseNoteTextareaId = null;
        this.apiUrlAddCaseNotePost = null;
        this.submitNoteButtonId = null;
    }

    connectedCallback() {

        this.caseNotesContainerId = this.getAttribute("data-case-notes-container-id");
        this.caseNotesAlertId = this.getAttribute("data-case-notes-alert-id");
        this.newCaseNoteTextareaId = this.getAttribute("data-new-case-note-textarea-id");
        this.apiUrlAddCaseNotePost = this.getAttribute("data-api-url-add-case-note-post");
        this.submitNoteButtonId = this.getAttribute("data-submit-note-button-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="d-flex flex-column h-100">
    <div class="flex-grow-1 overflow-auto pe-3 ms-3 ps-4 position-relative border-2 border-primary" id="${this.caseNotesContainerId}">
        <div class="position-relative mb-4">
            <div class="d-flex justify-content-between mb-1 align-items-center">
                <span class="fw-bold text-dark">Juan Pérez</span>
                <small class="text-secondary fw-medium">Hoy, 10:45 am</small>
            </div>
            <div class="p-3 bg-white border rounded shadow-sm text-dark mt-2">
                Hablé con el comité de vecinos, dicen que enviarán maquinaria en la tarde. Seguimos pendientes.
            </div>
        </div>
    </div>
    <div class="mt-4 pt-3 bg-white">
        <div id="${this.caseNotesAlertId}" class="alert alert-info d-none" role="alert">
            El caso está en revisión, no se pueden añadir notas en este momento.
        </div>
        <div>
            <div class="mb-3">
                <label for="${this.newCaseNoteTextareaId}" class="form-label fw-bold text-dark d-flex align-items-center">Añadir nueva nota al caso</label>
                <textarea class="form-control" id="${this.newCaseNoteTextareaId}" rows="3" placeholder="Escribe un comentario, actualización o seguimiento del caso..."></textarea>
            </div>
            <div class="d-flex justify-content-end">
                <button class="btn btn-primary px-4 fw-bold shadow-sm" id="${this.submitNoteButtonId}">Enviar Nota</button>
            </div>
        </div>
    </div>
</div>
        `;
    }

    addCreatedNote(userId, userName, noteCreatedAt, noteContent) {
        const caseNotesContainer = this.querySelector(`#${this.caseNotesContainerId}`);
        caseNotesContainer.innerHTML += `
<div class="position-relative mb-4">
    <div class="d-flex justify-content-between mb-1 align-items-center">
        <span class="fw-bold text-dark">#${userId} ${userName}</span>
        <small class="text-secondary fw-medium">${noteCreatedAt}</small>
    </div>
    <div class="p-3 bg-white border rounded shadow-sm text-dark mt-2">
        ${noteContent}
    </div>
</div>
        `;
    }

    setListenerSubmitNoteButton(submitNoteButton) {
        submitNoteButton.addEventListener("click", async () => {
            
            submitNoteButton.disabled = true;

            const submitNoteButtonInnerHTML = submitNoteButton.innerHTML;

            submitNoteButton.innerHTML = `
<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
Enviando...
            `;

            const newCaseNoteTextarea = this.querySelector(`#${this.newCaseNoteTextareaId}`);

            const caseNoteContent = newCaseNoteTextarea.value;

            if (!isDescription(caseNoteContent)) {
                renderErrorToast("Nota no válida!");
                submitNoteButton.innerHTML = submitNoteButtonInnerHTML;
                submitNoteButton.disabled = false;
                return;
            }

            const caseNote = {
                idCase: this.case.id,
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

                const userId = responseData.userId;
                const userName = responseData.userName;
                const noteCreatedAt = responseData.createdAt;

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

    setContent(caseNotesData, isCaseLocked) {

        //Obtener los elementos a ser llenados dinámicamente
        const caseNotesAlert = this.querySelector(`#${this.caseNotesAlertId}`);
        const caseNotesContainer = this.querySelector(`#${this.caseNotesContainerId}`);
        const newCaseNoteTextarea = this.querySelector(`#${this.newCaseNoteTextareaId}`);
        const submitNoteButton = this.querySelector(`#${this.submitNoteButtonId}`);

        //Ordenar notas por fecha (la más vieja primero)
        const sortedCaseNotesData = Array.from(caseNotesData).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

        sortedCaseNotesData.forEach(caseNote => {

            const userId = caseNote.userId;
            const userName = caseNote.userName;
            const noteContent = caseNote.content;
            const createdAt = convertUTCToHondurasTime(caseNote.createdAt);
            
            caseNotesContainer.innerHTML += `
<div class="position-relative mb-4">
    <div class="d-flex justify-content-between mb-1 align-items-center">
        <span class="fw-bold text-dark">#${userId} ${userName}</span>
        <small class="text-secondary fw-medium">${createdAt}</small>
    </div>
    <div class="p-3 bg-white border rounded shadow-sm text-dark mt-2">
        ${noteContent}
    </div>
</div>
            `;
        });

        if (isCaseLocked) {
            caseNotesAlert.classList.remove("d-none");
            newCaseNoteTextarea.disabled = true;
            submitNoteButton.disabled = true;
        } else {
            setListenerSubmitNoteButton(submitNoteButton);
        }
    }

    reset() {
        const caseNotesContainer = this.querySelector(`#${this.caseNotesContainerId}`);
        const caseNotesAlert = this.querySelector(`#${this.caseNotesAlertId}`);
        const newCaseNoteTextarea = this.querySelector(`#${this.newCaseNoteTextareaId}`);
        const submitNoteButton = this.querySelector(`#${this.submitNoteButtonId}`);

        caseNotesContainer.innerHTML = "";
        caseNotesAlert.classList.add("d-none");
        newCaseNoteTextarea.value = "";
        submitNoteButton.disabled = true;
    }
}

const registerCaseNotes = () => {
    customElements.define("case-notes", CaseNotes);
}

export { registerCaseNotes };