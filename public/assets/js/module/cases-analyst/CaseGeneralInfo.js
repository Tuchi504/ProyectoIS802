class CaseGeneralInfo extends HTMLElement {

    constructor() {
        super();
        this.caseDescriptionTextId = null;
        this.caseCreatedAtTextId = null;
        this.caseCreatedByTextId = null;
        this.assignmentContainerId = null;
        this.assignMeButtonId = null;
    }

    connectedCallback() {

        this.caseDescriptionTextId = this.getAttribute("data-case-description-text-id");
        this.caseCreatedAtTextId = this.getAttribute("data-case-created-at-text-id");
        this.caseCreatedByTextId = this.getAttribute("data-case-created-by-text-id");
        this.assignmentContainerId = this.getAttribute("data-assignment-container-id");
        this.assignMeButtonId = this.getAttribute("data-assign-me-button-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="row g-4">
    <div class="col-12 col-lg-8">
        <h5 class="fw-bold mb-3 pb-2 text-dark">Descripción del caso</h5>
        <p class="text-dark shadow-sm p-3 rounded" id="${this.caseDescriptionTextId}">
        </p>
    </div>
    <div class="col-12 col-lg-4">
        <div class="card shadow-sm border-0 bg-white">
            <div class="card-body">
                <h6 class="card-title fw-bold text-muted mb-3">Información General</h6>
                <div class="mb-3">
                    <small class="text-muted d-block">Fecha y hora de creación:</small>
                    <span class="fw-medium text-dark" id="${this.caseCreatedAtTextId}"></span>
                </div>
                <div class="mb-3">
                    <small class="text-muted d-block">Creado por:</small>
                    <span class="fw-medium text-dark" id="${this.caseCreatedByTextId}"></span>
                </div>
                <div class="mb-3">
                    <small class="text-muted d-block mb-1">Estado de Asignación:</small>
                    <div id="${this.assignmentContainerId}" class="d-flex justify-content-center align-items-center gap-2">
                        <button class="btn btn-primary w-50 py-1 shadow-sm fw-bold" id="${this.assignMeButtonId}">Asignarme este caso</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
        `;
    }

    setContent(caseData, isCaseLocked) {

        //Obtener elementos a ser llenados dinámicamente
        const caseDescriptionParagraph = this.querySelector(`#${this.caseDescriptionTextId}`);
        const caseCreatedAtText = this.querySelector(`#${this.caseCreatedAtTextId}`);
        const caseCreatedByText = this.querySelector(`#${this.caseCreatedByTextId}`);
        const assignmentContainer = this.querySelector(`#${this.assignmentContainerId}`);
        const assignMeButton = this.querySelector(`#${this.assignMeButtonId}`);

        //Llenar los elementos con la información del caso
        caseDescriptionParagraph.textContent = caseData.description;
        caseCreatedAtText.textContent = convertUTCToHondurasTime(caseData.createdAt);
        caseCreatedByText.textContent = caseData.createdBy;

        //Llenar el contenedor de asignación
        if (caseData.isAssignedToMe) {
            assignmentContainer.innerHTML = `
<div class="alert alert-info" role="alert">
    Usted está atendiendo este caso.
</div>
`;
        } else if (caseData.assignedTo !== null) {
            assignmentContainer.innerHTML = `
<div class="alert alert-warning" role="alert">
    El caso está asignado al analista ${caseData.assignedTo}.
</div>`;
        } else if (isCaseLocked) {
            assignmentContainer.innerHTML = `
<div class="alert alert-warning" role="alert">
    El caso está en revisión, no puedes asignarte este caso en este momento.
</div>`;
        } else {
            assignmentContainer.innerHTML = `
<button class="btn btn-primary w-50 py-1 shadow-sm fw-bold" id="${this.assignMeButtonId}">Asignarme este caso</button>
`;
        }
    }
}

const registerCaseGeneralInfo = () => {
    customElements.define("case-general-info", CaseGeneralInfo);
}

export { registerCaseGeneralInfo };
