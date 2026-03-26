import { renderSuccessModal } from "../utils/SuccessModal.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { isTitle, isDescription, isNumericId } from "../utils/validators.js";

/**
 * Clase que representa una ventana modal en la que se puede crear un caso de riesgo ocupacional
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/24
 * @date 2026/03/24
 */
class CreateCaseModal extends HTMLElement {

    constructor() {
        super();
    }

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM
     */
    async connectedCallback() {

        this.modalId = this.getAttribute("data-modal-id");
        this.viewReportModalId = this.getAttribute("data-view-report-modal-id");
        this.modalTitleId = this.getAttribute("data-modal-title-id");
        this.numberOfReportsSpanId = this.getAttribute("data-number-of-reports-span-id");
        this.caseReportsIdsContainerId = this.getAttribute("data-case-reports-ids-container-id");
        this.caseTitleInputId = this.getAttribute("data-case-title-input-id");
        this.caseDescriptionTextareaId = this.getAttribute("data-case-description-textarea-id");
        this.caseRiskTypesSelectId = this.getAttribute("data-case-risk-types-select-id");
        this.registerCaseRelationButtonId = this.getAttribute("data-register-case-relation-button-id");
        this.relationTypesSelectId = this.getAttribute("data-relation-types-select-id");
        this.searchCaseInputId = this.getAttribute("data-search-case-input-id");
        this.searchCaseResultsContainerId = this.getAttribute("data-search-case-results-container-id");
        this.createCaseButtonId = this.getAttribute("data-create-case-button-id");
        this.apiUrlCasesGet = this.getAttribute("data-api-url-cases-get");
        this.apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        this.apiUrlCaseTypesRelationGet = this.getAttribute("data-api-url-case-types-relation-get");
        this.apiUrlCasesPost = this.getAttribute("data-api-url-cases-post");

        this.innerHTML = `
<div class="modal fade" id="${this.modalId}" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div class="modal-content">
        <div class="modal-header">
            <h5 class="modal-title d-flex align-items-center flex-wrap gap-2 text-dark" id="${this.modalTitleId}">
                Crear caso
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
            <div class="row">
                <div class="col-12 mb-4">
                    <label class="form-label fw-bold text-dark">Reportes seleccionados (<span id="${this.numberOfReportsSpanId}">0</span>):</label>
                    <div id="${this.caseReportsIdsContainerId}" class="d-flex flex-wrap gap-2"></div>
                </div>
                <div class="col-12 mb-3">
                    <label for="${this.caseTitleInputId}" class="form-label fw-bold text-dark">Título del caso</label>
                    <input type="text" class="form-control" id="${this.caseTitleInputId}">
                </div>
                <div class="col-12 mb-3">
                    <label for="${this.caseDescriptionTextareaId}" class="form-label fw-bold text-dark">Descripción del caso</label>
                    <textarea class="form-control" id="${this.caseDescriptionTextareaId}" rows="3"></textarea>
                </div>
                <div class="col-12 mb-3">
                    <label for="${this.caseRiskTypesSelectId}" class="form-label fw-bold text-dark">Tipo de riesgo</label>
                    <select class="form-select" id="${this.caseRiskTypesSelectId}">
                        <option value="">Seleccione</option>
                    </select>
                </div>
                <div class="col-12 mb-3">
                    <button type="button" class="btn btn-outline-primary" id="${this.registerCaseRelationButtonId}" data-bs-toggle="collapse" data-bs-target="#register-case-relation-collapse" aria-expanded="false" aria-controls="register-case-relation-collapse"><i class="bi bi-link-45deg"></i> Registrar relación</button>
                </div>
            </div>
            <div class="collapse" id="register-case-relation-collapse">
                <div class="row">
                    <div class="col-12 mb-3">
                        <label for="${this.relationTypesSelectId}" class="form-label fw-bold text-dark">Tipo de relación</label>
                        <select class="form-select" id="${this.relationTypesSelectId}">
                            <option value="">Seleccione</option>
                        </select>
                    </div>
                    <div class="col-12 mb-3">
                        <label for="${this.searchCaseInputId}" class="form-label fw-bold text-dark">Buscar caso existente</label>
                        <input type="text" class="form-control" id="${this.searchCaseInputId}" placeholder="Ingrese el Id o título del caso a relacionar">
                    </div>
                    <div class="col-12 mb-3" id="${this.searchCaseResultsContainerId}"></div>
                </div>
            </div>
        </div>
        <div class="modal-footer d-flex justify-content-end gap-2">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            <button type="button" class="btn btn-primary" id="${this.createCaseButtonId}">Crear caso</button>
        </div>
        </div>
    </div>
</div>
        `;

        //Obtener los tipos de riesgo
        const riskTypes = await this.getRiskTypes(this.apiUrlRiskTypesGet);
        const riskTypesSelect = this.querySelector(`#${this.caseRiskTypesSelectId}`);
        riskTypes.forEach(riskType => {
            const option = document.createElement("option");
            option.value = riskType.id;
            option.textContent = riskType.name;
            riskTypesSelect.appendChild(option);
        });

        //Obtener los tipos de relación
        const relationTypes = await this.getRelationTypes(this.apiUrlCaseTypesRelationGet);
        const relationTypesSelect = this.querySelector(`#${this.relationTypesSelectId}`);
        relationTypes.forEach(relationType => {
            const option = document.createElement("option");
            option.value = relationType.id;
            option.textContent = relationType.name;
            relationTypesSelect.appendChild(option);
        });

        //Agregar evento al botón de crear caso
        const createCaseButton = this.querySelector(`#${this.createCaseButtonId}`);
        createCaseButton.addEventListener("click",
            this.createCase.bind(this, createCaseButton)
        );
    }

    /**
     * Método que establece los reportes seleccionados para crear el caso
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/24
     * @date 2026/03/24
     * @param {Array<number>} reportsIds Arreglo de identificadores de los reportes seleccionados para crear el caso.
     */
    setCaseReports(reportsIds = []) {

        this.caseReportsIds = reportsIds;
    }

    /**
     * Método que establece la información de la modal
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/24
     * @date 2026/03/24
     * @param {Array<number>} reportsIds Arreglo de identificadores de los reportes seleccionados para crear el caso.
     */
    async setModalInformation(reportsIds = []) {

        this.setCaseReports(reportsIds);

        const numberOfReportsSpan = this.querySelector(`#${this.numberOfReportsSpanId}`);

        numberOfReportsSpan.textContent = this.caseReportsIds.length;

        const reportsIdsContainer = this.querySelector(`#${this.caseReportsIdsContainerId}`);
        if (reportsIdsContainer) {
            reportsIdsContainer.innerHTML = "";
            this.caseReportsIds.forEach(id => {
                const badge = document.createElement("span");
                badge.className = "badge bg-secondary shadow-sm px-2 py-1";
                badge.innerHTML = `<i class="bi bi-hash"></i>${id}`;
                reportsIdsContainer.appendChild(badge);
            });
        }
    }

    /**
     * Método que obtiene el catálogo de los tipos de riesgo del backend
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/24
     * @date 2026/03/24
     * @param {string} apiUrlRiskTypesGet URL del API para obtener los tipos de riesgo.
     * @returns {Promise<Array<Object>>} Arreglo con los tipos de riesgo.
     */
    async getRiskTypes(apiUrlRiskTypesGet) {
        try {
            const response = await fetch(apiUrlRiskTypesGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los tipos de riesgo: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const riskTypes = dataResponse.data;

            return riskTypes;
        
        } catch (error) {

            console.error(error);
            return [];
        }
    }

    /**
     * Método que obtiene el catálogo de los tipos de relación entre casos del backend
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/24
     * @date 2026/03/24
     * @param {string} apiUrlRelationTypesGet URL del API para obtener los tipos de relación.
     * @returns {Promise<Array<Object>>} Arreglo con los tipos de relación.
     */
    async getRelationTypes(apiUrlRelationTypesGet) {
        try {
            const response = await fetch(apiUrlRelationTypesGet);

            if (!response.ok) {
                throw new Error(`Error al obtener los tipos de relación: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const relationTypes = dataResponse.data;

            return relationTypes;
        
        } catch (error) {

            console.error(error);
            return [];
        }
    }

    /**
     * Método que crea un nuevo caso
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/24
     * @date 2026/03/24
     * @param {HTMLButtonElement} createCaseButton Botón que manda a crear el caso.
     */
    async createCase(createCaseButton) {

        //Bloquear el botón de crear caso
        createCaseButton.disabled = true;

        //Obteniendo los inputs
        const caseTitleInput = this.querySelector(`#${this.caseTitleInputId}`);
        const caseDescriptionTextarea = this.querySelector(`#${this.caseDescriptionTextareaId}`);
        const caseRiskTypeSelect = this.querySelector(`#${this.caseRiskTypesSelectId}`);
        const caseRelationTypeSelect = this.querySelector(`#${this.relationTypesSelectId}`);
        const caseToBeRelatedSelect = this.querySelector(`#${this.searchCaseResultsContainerId}`);

        //Obteniendo valores de los inputs
        const caseTitle = caseTitleInput.value?.trim();
        const caseDescription = caseDescriptionTextarea.value?.trim();
        const caseRiskType = caseRiskTypeSelect.value?.trim();
        const caseRelationType = caseRelationTypeSelect.value?.trim();
        const caseToBeRelated = caseToBeRelatedSelect.value?.trim();

        //Validaciones a los valores de los inputs
        //Título del caso
        if (!caseTitle) {
            renderErrorToast("El título es obligatorio!");
            createCaseButton.disabled = false;
            return;
        } else
        if (!isTitle(caseTitle)) {    
            renderErrorToast("Ingresa un título de caso válido.");
            createCaseButton.disabled = false;
            return;
        }

        //Descripción del caso
        if (!caseDescription) {
            renderErrorToast("La descripción del caso es obligatoria.");
            createCaseButton.disabled = false;
            return;
        } else
        if (!isDescription(caseDescription)) {
            renderErrorToast("Ingresa una descripción válida.");
            createCaseButton.disabled = false;
            return;
        }

        //Tipo de riesgo
        if (!caseRiskType) {
            renderErrorToast("El tipo de riesgo es obligatorio.");
            createCaseButton.disabled = false;
            return;
        } else
        if (!isNumericId(caseRiskType)) {
            renderErrorToast("Tipo de riesgo no válido.");
            createCaseButton.disabled = false;
            return;
        }

        //Tipo de relación
        let registerCaseRelation = true;
        if (!caseRelationType) {
            registerCaseRelation = false;
        } else
        if (!isNumericId(caseRelationType)) {
            renderErrorToast("Tipo de relación de caso no válida.");
            createCaseButton.disabled = false;
            return;
        }

        //Caso a ser relacionado
        if (registerCaseRelation && !caseToBeRelated) {
            renderErrorToast("No seleccionaste el caso a ser relacionado.");
            createCaseButton.disabled = false;
            return;
        } else
        if (registerCaseRelation && !isNumericId(caseToBeRelated)) {
            renderErrorToast("Selección de caso no válida.");
            createCaseButton.disabled = false;
            return;
        }

        const caseInformation = {
            title: caseTitle,
            description: caseDescription,
            idRiskType: caseRiskType,
            idRelationType: null,//por mientras null
            idCaseToBeRelated: null,//por mientras null
            idsReports: this.caseReportsIds.join(",")
        };

        //Enviar
        try {
            const response = await fetch(
                this.apiUrlCasesPost,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(caseInformation)
                }
            );

            if (!response.ok) {
                throw new Error(`Error al registrar el caso: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al registrar el caso: ${responseData.message}`);
            }

            const caseId = responseData.caseId;

            renderSuccessModal("Éxito", `Se registró al caso correctamente!\nCaso #${caseId}`);

            document.dispatchEvent(
                new CustomEvent(
                    "case-created-successfully",
                    {
                        bubbles: true,
                        composed: true,
                        detail: {
                            reportsIds: this.caseReportsIds
                        }
                    }
                )
            );

            const modalInstance = bootstrap.Modal.getInstance(this.querySelector(`#${this.modalId}`));
            modalInstance.hide();

        } catch (error) {
            
            console.error(error);
            renderErrorToast(error.message);
        }

        //Activar el botón
        createCaseButton.disabled = false;
    }

    /**
     * Método que limpia todas las propiedades del componente
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/24
     * @date 2026/03/24
     */
    clearAllProperties() {

        this.caseReportsIds = [];

        const numberOfReportsSpan = this.querySelector(`#${this.numberOfReportsSpanId}`);
        const caseTitleInput = this.querySelector(`#${this.caseTitleInputId}`);
        const caseDescriptionTextarea = this.querySelector(`#${this.caseDescriptionTextareaId}`);
        const caseRiskTypesSelect = this.querySelector(`#${this.caseRiskTypesSelectId}`);
        const relationTypesSelect = this.querySelector(`#${this.relationTypesSelectId}`);
        const searchCaseInput = this.querySelector(`#${this.searchCaseInputId}`);
        const searchCaseResultsContainer = this.querySelector(`#${this.searchCaseResultsContainerId}`);
        const reportsIdsContainer = this.querySelector(`#${this.caseReportsIdsContainerId}`);

        numberOfReportsSpan.textContent = "";
        caseTitleInput.value = "";
        caseDescriptionTextarea.value = "";
        caseRiskTypesSelect.value = "";
        relationTypesSelect.value = "";
        searchCaseInput.value = "";
        searchCaseResultsContainer.innerHTML = "";
        reportsIdsContainer.innerHTML = "";
    }
}

/**
 * Función que registra el elemento customizado de la modal para crear un caso de riesgo ocupacional
 */
const registerCreateCaseModal = () => {
    
    customElements.define("create-case-modal", CreateCaseModal);
}

export { registerCreateCaseModal };