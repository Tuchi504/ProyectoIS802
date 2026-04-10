/**
 * Clase que representa al contenido de la pestaña o tab de información general de un caso.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/07
 * @date 2026/04/08
 */
class CaseGeneralInfo extends HTMLElement {

    constructor() {
        super();
        this.caseDescriptionTextId = null;
        this.caseCreatedAtTextId = null;
        this.caseCreatedByTextId = null;
        this.assignmentContainerId = null;
        this.assignMeButtonId = null;
        this.apiUrlAssignCaseToMeUpdate = null;
    }

    /**
     * Método que se ejecuta cuando el componente es insertado en el DOM.
     */
    connectedCallback() {

        this.caseDescriptionTextId = this.getAttribute("data-case-description-text-id");
        this.caseCreatedAtTextId = this.getAttribute("data-case-created-at-text-id");
        this.caseCreatedByTextId = this.getAttribute("data-case-created-by-text-id");
        this.assignmentContainerId = this.getAttribute("data-assignment-container-id");
        this.assignMeButtonId = this.getAttribute("data-assign-me-button-id");
        this.apiUrlAssignCaseToMePut = this.getAttribute("data-api-url-assign-case-to-me-put");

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

    /**
     * Método que establece el evento del botón "Asignarme este caso", el cual envía una petición al backend para asignar el caso al analista actual.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {number} caseId Id del caso que se quiere asignar. 
     */
    setAssignMeButtonEvent(caseId) {

        const assignCaseToMeButton = this.querySelector(`#${this.assignMeButtonId}`);

        const assignmentContainer = this.querySelector(`#${this.assignmentContainerId}`);

        assignCaseToMeButton.addEventListener("click", async () => {

            const assignCaseToMeButtonInnerHTML = assignCaseToMeButton.innerHTML;

            assignCaseToMeButton.disabled = true;

            assignCaseToMeButton.innerHTML = `
<div class="spinner-border spinner-border-sm" role="status"></div> Asignando...
            `;
            try {
                const response = await fetch(
                    this.apiUrlAssignCaseToMePut,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            caseId: caseId,
                        }),
                });

                if (!response.ok) {
                    throw new Error(`Error al asignarse el caso: ${response.status} ${response.statusText}`);
                }

                const responseData = await response.json();

                if (!responseData.status) {
                    throw new Error(`Error al asignarse el caso: ${responseData.message}`);
                }

                assignmentContainer.innerHTML = `
<div class="alert alert-info" role="alert">
    Usted está atendiendo este caso.
</div>
`;
                document.dispatchEvent(new CustomEvent("case-assigned-to-me", {
                    detail: {
                        caseId: caseId,
                    },
                    bubbles: true,
                    composed: true,
                }));
            } catch (error) {
                console.error(error);
                assignCaseToMeButton.innerHTML = assignCaseToMeButtonInnerHTML;
                assignCaseToMeButton.disabled = false;
            }
        });
    }

    /**
     * Método que establece el contenido de la pestaña o tab de información general del caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {object} caseData Objeto con la información del caso.
     * @param {boolean} isCaseLocked Indica si el caso está bloqueado o no, es decir, si hay otro analista de casos con este mismo caso abierto.
     */
    setContent(caseData, isCaseLocked) {

        //Obtener elementos a ser llenados dinámicamente
        const caseDescriptionParagraph = this.querySelector(`#${this.caseDescriptionTextId}`);
        const caseCreatedAtText = this.querySelector(`#${this.caseCreatedAtTextId}`);
        const caseCreatedByText = this.querySelector(`#${this.caseCreatedByTextId}`);
        const assignmentContainer = this.querySelector(`#${this.assignmentContainerId}`);

        //Llenar los elementos con la información del caso
        caseDescriptionParagraph.textContent = caseData.caseDescription;
        caseCreatedAtText.textContent = caseData.createdAt;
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
            this.setAssignMeButtonEvent(caseData.caseId);
        }
    }

    /**
     * Método que reinicia el contenido de la pestaña o tab de información general del caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     */
    reset() {
        const caseDescriptionParagraph = this.querySelector(`#${this.caseDescriptionTextId}`);
        const caseCreatedAtText = this.querySelector(`#${this.caseCreatedAtTextId}`);
        const caseCreatedByText = this.querySelector(`#${this.caseCreatedByTextId}`);
        const assignmentContainer = this.querySelector(`#${this.assignmentContainerId}`);

        caseDescriptionParagraph.textContent = "";
        caseCreatedAtText.textContent = "";
        caseCreatedByText.textContent = "";
        assignmentContainer.innerHTML = "";
    }
}

/**
 * Función que registra al componente como elemento customizado en el DOM.
 */
const registerCaseGeneralInfo = () => {
    customElements.define("case-general-info", CaseGeneralInfo);
}

export { registerCaseGeneralInfo };
