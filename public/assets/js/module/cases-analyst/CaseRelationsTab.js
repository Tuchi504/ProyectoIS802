class CaseRelationsTab extends HTMLElement {

    constructor() {
        super();
        this.parentCaseContainerId = null;
        this.childrenCasesContainerId = null;
    }

    connectedCallback() {

        this.parentCaseContainerId = this.getAttribute("data-parent-case-container-id");
        this.childrenCasesContainerId = this.getAttribute("data-children-cases-container-id");

        this.style.display = "contents";

        this.innerHTML = `
<div class="row g-4">
    <div class="col-12 col-md-6 border-end">
        <h5 class="fw-bold mb-3 pb-2 text-primary d-flex align-items-center">
            <i class="bi bi-arrow-up-circle-fill me-2 fs-4"></i> Antecedente (Caso Padre)
        </h5>
        <p class="text-muted small mb-4">Caso padre del caso actual:</p>
        <div id="${this.parentCaseContainerId}" class="d-flex flex-column gap-3 mt-3 px-1">
            <div class="card shadow-sm border border-primary border-opacity-25 bg-white">
                <div class="card-body p-3 d-flex justify-content-between align-items-center">
                    <div>
                        <h6 class="mb-1 fw-bold text-dark">Caso #102</h6>
                        <span class="badge bg-primary bg-opacity-10 text-primary border border-primary">Reincidencia</span>
                    </div>
                    <button class="btn btn-sm btn-outline-primary shadow-sm"><i class="bi bi-box-arrow-up-right me-1"></i> Ver caso</button>
                </div>
            </div>
        </div>
    </div>
    <div class="col-12 col-md-6 ps-md-4">
        <h5 class="fw-bold mb-3 pb-2 text-danger d-flex align-items-center">
            <i class="bi bi-arrow-down-circle-fill me-2 fs-4"></i> Derivados (Casos Hijo)
        </h5>
        <p class="text-muted small mb-4">Casos reincidentes o consecuencias de este caso actual:</p>
        <div id="${this.childrenCasesContainerId}" class="d-flex flex-column gap-3 mt-3 px-1">
        </div>
    </div>
</div>
        `;
    }

    setViewCaseButtonsListeners() {


    }

    setContent(caseRelationsData, caseRow) {

        //Obtener los elementos a ser llenados dinámicamente
        const parentCaseContainer = this.querySelector(`#${this.parentCaseContainerId}`);
        const childrenCasesContainer = this.querySelector(`#${this.childrenCasesContainerId}`);

        //Limpiar los contenedores
        parentCaseContainer.innerHTML = "";
        childrenCasesContainer.innerHTML = "";

        //Llenar el contenedor del caso padre
        if (caseRelationsData.length > 0) {

            caseRelationsData.forEach(caseRelation => {

                const caseId = caseRelation.caseId;
                const title = caseRelation.title;
                const createdAt = caseRelation.createdAt;
                const relationType = caseRelation.relationType;

                const caseRelationInnerHTML = `
<div class="card shadow-sm border border-primary border-opacity-25 bg-white">
    <div class="card-body p-3 d-flex justify-content-between align-items-center">
        <div>
            <h6 class="mb-1 fw-bold text-dark">Caso #${caseId}</h6>
            <p class="text-muted small mb-4">Título: ${title}</p>
            <p class="text-muted small mb-4">Fecha de creación: ${createdAt}</p>
            <span class="badge bg-primary bg-opacity-10 text-primary border border-primary">${relationType}</span>
        </div>
        <button class="view-case-buttonbtn btn-sm btn-outline-primary shadow-sm"><i class="bi bi-eye me-1"></i> Ver caso</button>
    </div>
</div>
                `;

                if (relationType === "Reincidencia") {
                    
                    parentCaseContainer.innerHTML += caseRelationInnerHTML;

                } else if (relationType === "Consecuencia") {

                    childrenCasesContainer.innerHTML += caseRelationInnerHTML;

                }
            });
        }
    }
}

const registerCaseRelationsTab = () => {
    customElements.define("case-relations-tab", CaseRelationsTab);
}

export { registerCaseRelationsTab };
