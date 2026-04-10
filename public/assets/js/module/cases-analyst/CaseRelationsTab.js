import { convertUTCToHondurasTime } from "../utils/time-helper.js";

/**
 * Clase que representa el contenido de la pestaña o tab de relaciones que un caso tiene con otros casos.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/07
 * @date 2026/04/08
 */
class CaseRelationsTab extends HTMLElement {

    constructor() {
        super();
        this.parentCaseContainerId = null;
        this.childrenCasesContainerId = null;
    }

    /**
     * Método que se encarga de establecer el contenido de la pestaña o tab de relaciones.
     */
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

    /**
     * Método que se encarga de establecer los listeners de los botones de ver caso para que lancen un evento
     * personalizado que permita cambiar el caso actual.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     */
    setViewCaseButtonsListeners() {

        const viewCaseButtons = this.querySelectorAll(".view-case-button");

        viewCaseButtons.forEach(viewCaseButton => {
            viewCaseButton.addEventListener("click", () => {
                this.dispatchEvent(
                    new CustomEvent(
                        "request-case-change",
                        {
                            detail: {
                                caseId: viewCaseButton.getAttribute("data-case-id")
                            },
                            bubbles: true,
                            composed: true
                        }
                    )
                );     
            });
        });
    }

    /**
     * Método que se encarga de establecer el contenido de la pestaña o tab de relaciones del caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {Object} caseRelationsData Objeto que contiene los datos de las relaciones del caso.
     */
    setContent(caseRelationsData) {

        //Obtener los elementos a ser llenados dinámicamente
        const parentCaseContainer = this.querySelector(`#${this.parentCaseContainerId}`);
        const childrenCasesContainer = this.querySelector(`#${this.childrenCasesContainerId}`);

        //Limpiar los contenedores
        parentCaseContainer.innerHTML = "";
        childrenCasesContainer.innerHTML = "";

        const parentCase = caseRelationsData.caseRelations.parentCase;
        const childCases = caseRelationsData.caseRelations.childCases;

        //Llenar el contenedor del caso padre
        if (parentCase !== null) {

            const caseId = parentCase.caseId;
            const title = parentCase.title;
            const createdAt = parentCase.createdAt;
            const relationType = parentCase.relationType;

            const caseRelationInnerHTML = `
<div class="card shadow-sm border border-primary border-opacity-25 bg-white">
    <div class="card-body p-3 d-flex justify-content-between align-items-center">
        <div>
            <h6 class="mb-1 fw-bold text-dark">Caso #${caseId}</h6>
            <p class="text-muted small mb-4">Título: ${title}</p>
            <p class="text-muted small mb-4">Fecha de creación: ${convertUTCToHondurasTime(createdAt)}</p>
            <span class="badge bg-primary bg-opacity-10 text-primary border border-primary">${relationType}</span>
        </div>
        <button data-case-id="${caseId}" class="view-case-button btn btn-sm btn-outline-primary shadow-sm"><i class="bi bi-eye me-1"></i> Ver caso</button>
    </div>
</div>
`;
            parentCaseContainer.innerHTML = caseRelationInnerHTML;
        } else {
            parentCaseContainer.innerHTML = "<p class='text-muted small mb-4'>No hay caso padre, este caso es inédito.</p>";
        }

        //Llenar el contenedor de casos hijo
        if (childCases.length > 0) {

            Array.from(childCases).forEach(childCase => {

                const caseId = childCase.caseId;
                const title = childCase.title;
                const createdAt = childCase.createdAt;
                const relationType = childCase.relationType;

                const caseRelationInnerHTML = `
<div class="card shadow-sm border border-danger border-opacity-25 bg-white">
    <div class="card-body p-3 d-flex justify-content-between align-items-center">
        <div>
            <h6 class="mb-1 fw-bold text-dark">Caso #${caseId}</h6>
            <p class="text-muted small mb-4">Título: ${title}</p>
            <p class="text-muted small mb-4">Fecha de creación: ${convertUTCToHondurasTime(createdAt)}</p>
            <span class="badge bg-danger bg-opacity-10 text-danger border border-danger">${relationType}</span>
        </div>
        <button data-case-id="${caseId}" class="view-case-button btn btn-sm btn-outline-danger shadow-sm"><i class="bi bi-eye me-1"></i> Ver caso</button>
    </div>
</div>
`;
                childrenCasesContainer.innerHTML += caseRelationInnerHTML;
            });
        } else {
            childrenCasesContainer.innerHTML = "<p class='text-muted small mb-4'>No hay casos derivados.</p>";
        }
        this.setViewCaseButtonsListeners();
    }

    /**
     * Método que se encarga de limpiar el contenido de la pestaña o tab de relaciones del caso.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @date 2026/04/07
     */
    reset() {
        const parentCaseContainer = this.querySelector(`#${this.parentCaseContainerId}`);
        const childrenCasesContainer = this.querySelector(`#${this.childrenCasesContainerId}`);

        parentCaseContainer.innerHTML = "";
        childrenCasesContainer.innerHTML = "";
    }
}

/**
 * Función que se encarga de registrar el custom element en el DOM.
 */
const registerCaseRelationsTab = () => {
    customElements.define("case-relations-tab", CaseRelationsTab);
}

export { registerCaseRelationsTab };
