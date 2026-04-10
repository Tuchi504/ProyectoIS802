/**
 * Clase que representa una tarjeta en la que se puede visualizar la información de un caso que se puede vincular como reincidente o consecuente.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/31
 * @date 2026/04/07
 */
class CaseSuggestionCard extends HTMLElement {

    constructor() {
        super();
    }

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        this.cardId = this.getAttribute("data-case-card-id");
        this.caseId = this.getAttribute("data-case-id");
        this.statusBadgeClass = this.getAttribute("data-status-badge-class");
        this.caseState = this.getAttribute("data-case-state");
        this.caseTitle = this.getAttribute("data-case-title");
        this.caseRisk = this.getAttribute("data-case-risk");
        this.relationTypesContainerId = this.getAttribute("data-relation-types-container-id");
        this.suggestedCaseRelationInputsName = this.getAttribute("data-suggested-case-relation-inputs-name");
        this.viewCaseDetailsButtonId = this.getAttribute("data-view-case-details-button-id");

        this.relationTypes = null;

        this.style.display = "contents";

        this.innerHTML = `
<div id="${this.cardId}" class="col-10 col-sm-6 col-lg-5 mb-2 px-2">
    <div class="card h-100 shadow-sm border border-1 border-secondary-subtle rounded-3">
        <div class="card-header bg-transparent border-bottom-0 d-flex justify-content-between align-items-center pt-3">
            <span class="fw-bold text-secondary">#${this.caseId}</span>
            <span class="badge rounded-pill ${this.statusBadgeClass}">${this.caseState}</span>
        </div>
        <div class="card-body py-2">
            <h6 class="card-title text-truncate fw-bold text-dark mb-1" title="${this.caseTitle}">${this.caseTitle}</h6>
            <p class="card-text small text-muted mb-3">
                <i class="bi bi-exclamation-triangle text-warning me-1"></i> ${this.caseRisk}
            </p>
            <div class="d-flex flex-column gap-2 mb-2" id="${this.relationTypesContainerId}">
            </div>
        </div>
        <div class="card-footer bg-transparent border-top-0 pt-0 pb-3 text-center">
            <button id="${this.viewCaseDetailsButtonId}" type="button" class="btn btn-link btn-sm text-decoration-none text-secondary">
                <i class="bi bi-eye me-1"></i> Ver detalles del caso
            </button>
        </div>
    </div>
</div>
        `;
    }

    /**
     * Método que se encarga de establecer los tipos de relación entre casos.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/31
     * @date 2026/03/31
     * @param {Array} relationTypes Array que contiene la información de los tipos de relación.
     */
    setRelationTypes(relationTypes) {
        this.relationTypes = relationTypes;
    }

    /**
     * Método que se encarga de renderizar los tipos de relación de forma que funcionen como inputs radio para que solo se pueda seleccionar uno.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/03/31
     * @date 2026/04/07
     */
    renderRelationTypes() {

        const relationTypes = this.relationTypes || [];
        let relationTypesRadiosHTML = "";

        relationTypes.forEach(relationType => {

            const icon = relationType.id == 1 ? "bi-arrow-repeat" : (relationType.id == 2 ? "bi-lightning-charge" : "bi-link-45deg");
            const colorClass = relationType.id == 1 ? "btn-outline-primary" : (relationType.id == 2 ? "btn-outline-danger" : "btn-outline-secondary");

            relationTypesRadiosHTML += `
                <input type="radio" class="btn-check" name="${this.suggestedCaseRelationInputsName}" id="${relationType.id}-${this.caseId}" autocomplete="off" value="${relationType.id}-${this.caseId}">
                <label class="btn ${colorClass} btn-sm text-center rounded-pill px-3 shadow-none" for="${relationType.id}-${this.caseId}">
                    <i class="bi ${icon} me-1"></i>${relationType.name}
                </label>
            `;
        });
        
        const relationTypesContainer = this.querySelector(`#${this.relationTypesContainerId}`);
        if (relationTypesContainer) {
            relationTypesContainer.innerHTML = relationTypesRadiosHTML;
        }
    }
}

/**
 * Función que se encarga de registrar el elemento como un custom element.
 */
const registerCaseSuggestionCard = () => {

    customElements.define("case-suggestion-card", CaseSuggestionCard);
}

export { registerCaseSuggestionCard };