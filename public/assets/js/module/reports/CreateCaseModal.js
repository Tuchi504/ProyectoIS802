import { renderSuccessModal } from "../utils/SuccessModal.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { isTitle, isDescription, isNumericId } from "../utils/text-validators.js";

/**
 * Clase que representa una ventana modal en la que se puede crear un caso de riesgo ocupacional
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/24
 * @date 2026/04/01
 */
class CreateCaseModal extends HTMLElement {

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
        this.caseSuggestionsContainerId = this.getAttribute("data-case-suggestions-container-id");
        this.caseRelationInputsName = this.getAttribute("data-case-relation-inputs-name");
        this.createCaseButtonId = this.getAttribute("data-create-case-button-id");
        this.apiUrlCasesSuggestionsGet = this.getAttribute("data-api-url-cases-suggestions-post");
        this.apiUrlRiskTypesGet = this.getAttribute("data-api-url-risk-types-get");
        this.apiUrlCaseTypesRelationGet = this.getAttribute("data-api-url-case-types-relation-get");
        this.apiUrlCasesPost = this.getAttribute("data-api-url-cases-post");

        this.caseReportsIds = [];
        this.relationTypes = [];
        this.suggestionTimeOut = null;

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
                    <div class="col-12 mt-3">
                        <div class="d-flex align-items-center mb-2">
                            <h6 class="fw-bold text-dark m-0">Casos sugeridos</h6>
                        </div>
                        <p class="text-muted small mb-3">Basado en la información ingresada, hemos encontrado casos similares o que pueden relacionarse. ¿Deseas vincular este nuevo reporte a uno de ellos?</p>
                        <div class="row flex-nowrap overflow-auto pb-3 px-2 mx-0" id="${this.caseSuggestionsContainerId}"></div>
                    </div>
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

        //Obtener los inputs para asignar eventos con debounce
        const caseTitleInput = this.querySelector(`#${this.caseTitleInputId}`);
        const caseDescriptionTextarea = this.querySelector(`#${this.caseDescriptionTextareaId}`);
        const caseRiskTypeSelect = this.querySelector(`#${this.caseRiskTypesSelectId}`);

        const handleInputWithDelay = () => {

            //Cancelar timeout
            clearTimeout(this.suggestionTimeOut);
            //Establecer uno nuevo
            this.suggestionTimeOut = setTimeout(
                () => {
                    this.renderSuggestedCases();
                }, 800
            );
        };

        caseTitleInput.addEventListener("input", handleInputWithDelay);
        caseDescriptionTextarea.addEventListener("input", handleInputWithDelay);
        caseRiskTypeSelect.addEventListener("change", handleInputWithDelay);
        
        //Obtener los tipos de relación
        this.relationTypes = await this.getRelationTypes(this.apiUrlCaseTypesRelationGet);

        //Obtener los tipos de riesgo
        const riskTypes = await this.getRiskTypes(this.apiUrlRiskTypesGet);
        riskTypes.forEach(riskType => {
            const option = document.createElement("option");
            option.value = riskType.id;
            option.textContent = riskType.name;
            caseRiskTypeSelect.appendChild(option);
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
     * Método que se encarga de realizar la petición al backend para obtener los casos sugeridos de acuerdo al título, descripción y tipo de riesgo del caso que se está creando.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/30
     * @date 2026/03/31
     * @returns {Promise<Array<Object>>} Arreglo con la información de los casos sugeridos o un arreglo vacío si ocurre un error.
     */
    async getSuggestedCases() {

        //Obtener los valores de los inputs de título, descripción y  tipo de riesgo
        const caseTitleInput = this.querySelector(`#${this.caseTitleInputId}`);
        const caseDescriptionTextarea = this.querySelector(`#${this.caseDescriptionTextareaId}`);
        const caseRiskTypeSelect = this.querySelector(`#${this.caseRiskTypesSelectId}`);

        const caseTitle = caseTitleInput.value?.trim();
        const caseDescription = caseDescriptionTextarea.value?.trim();
        const caseRiskTypeId = caseRiskTypeSelect.value?.trim();
        const idsReports = this.caseReportsIds.join(",");

        const payload = {
            title: caseTitle,
            description: caseDescription,
            idRiskType: caseRiskTypeId,
            idsReports: idsReports
        };

        try {
            const response = await fetch(
                this.apiUrlCasesSuggestionsGet,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }
            );

            if (!response.ok) {
                throw new Error(`Error al obtener los casos sugeridos: ${response.status} ${response.statusText}`);
            }

            const dataResponse = await response.json();

            if (!dataResponse.status) {
                throw new Error(dataResponse.message);
            }

            const suggestedCases = dataResponse.data;

            return suggestedCases;

        } catch (error) {

            console.error(error);
            return [];
        }
    }

    /**
     * Método que se encarga de renderizar los casos sugeridos utilizando el componente case-suggestion-card.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/30
     * @date 2026/04/31
     */
    async renderSuggestedCases() {

        const suggestedCasesContainer = this.querySelector(`#${this.caseSuggestionsContainerId}`);

        if (suggestedCasesContainer) {
            suggestedCasesContainer.innerHTML = "";
        }

        suggestedCasesContainer.innerHTML = `
<div class="col-12 d-flex flex-column align-items-center justify-content-center py-4">
    <div class="spinner-border text-primary shadow-sm" role="status"></div>
    <span class="text-muted small mt-2 fw-semibold">Analizando coincidencias...</span>
</div>
        `;

        const suggestedCases = await this.getSuggestedCases();

        if (suggestedCases.length !== 0) {

            suggestedCasesContainer.innerHTML = "";

            suggestedCases.forEach(suggestedCase => {

                const id = suggestedCase.id;
                const caseTitle = suggestedCase.title;
                const riskType = suggestedCase.riskType;
                const state = suggestedCase.state;
                const statusBadgeClass = this.getCaseStateBadge(state); //TODO: Implementar método

                const suggestedCaseCard = document.createElement("case-suggestion-card");
                suggestedCaseCard.setAttribute("data-case-card-id", `case-suggestion-card-${id}`);
                suggestedCaseCard.setAttribute("data-case-id", id);
                suggestedCaseCard.setAttribute("data-status-badge-class", statusBadgeClass);
                suggestedCaseCard.setAttribute("data-case-state", state);
                suggestedCaseCard.setAttribute("data-case-title", caseTitle);
                suggestedCaseCard.setAttribute("data-case-risk", riskType);
                suggestedCaseCard.setAttribute("data-relation-types-container-id", `relation-types-container-${id}`);
                suggestedCaseCard.setAttribute("data-suggested-case-relation-inputs-name", `${this.caseRelationInputsName}`);
                suggestedCaseCard.setAttribute("data-view-case-details-button-id", `view-case-details-button-${id}`);
                
                suggestedCasesContainer.appendChild(suggestedCaseCard);
                
                suggestedCaseCard.setRelationTypes(this.relationTypes);
                suggestedCaseCard.renderRelationTypes();
            });
        } else {
            suggestedCasesContainer.innerHTML = `
<div class="col-12">
    <div class="alert alert-info" role="alert">
        No se encontraron casos sugeridos.
    </div>
</div>
            `;
        }
    }
    
    /**
     * Método que obtiene la clase del badge según el estado del caso.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/30
     * @date 2026/04/30
     * @param {string} state Estado del caso.
     * @returns {string} Clase del badge según el estado del caso.
     */
    getCaseStateBadge(state) {
        switch (state) {
            case "Nuevo":
                return "badge bg-success";
            case "Abierto":
                return "badge bg-primary";
            case "En proceso":
                return "badge bg-warning";
            case "Solucionado":
                return "badge bg-success";
            case "Anulado":
                return "badge bg-danger";
            default:
                return "badge bg-secondary";
        }
    }

    /**
     * Método que se encarga de enviar la petición al backend para crear un nuevo caso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/24
     * @date 2026/03/25
     * @param {HTMLButtonElement} createCaseButton Botón que manda a crear el caso.
     */
    async createCase(createCaseButton) {

        //Bloquear el botón de crear caso
        createCaseButton.disabled = true;
        const createCaseButtonInnerHTML = createCaseButton.innerHTML;
        createCaseButton.innerHTML = `
        <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
        Creando caso...
        `;

        //Obteniendo los inputs
        const caseTitleInput = this.querySelector(`#${this.caseTitleInputId}`);
        const caseDescriptionTextarea = this.querySelector(`#${this.caseDescriptionTextareaId}`);
        const caseRiskTypeSelect = this.querySelector(`#${this.caseRiskTypesSelectId}`);

        //Obteniendo valores de los inputs
        const caseTitle = caseTitleInput.value?.trim();
        const caseDescription = caseDescriptionTextarea.value?.trim();
        const caseRiskType = caseRiskTypeSelect.value?.trim();
        let idCaseRelationType = null;
        let idCaseToBeRelated = null;
        const selectedRelationRadio = this.querySelector(`input[name="${this.caseRelationInputsName}"]:checked`);
        if (selectedRelationRadio) {
            const relationData = selectedRelationRadio.value.split("-");
            idCaseRelationType = relationData[0];
            idCaseToBeRelated = relationData[1];
        }

        //Validaciones a los valores de los inputs
        //Título del caso
        if (!caseTitle) {
            renderErrorToast("El título es obligatorio!");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
            return;
        } else
        if (!isTitle(caseTitle)) {    
            renderErrorToast("Ingresa un título de caso válido.");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
            return;
        }
        
        //Descripción del caso
        if (!caseDescription) {
            renderErrorToast("La descripción del caso es obligatoria.");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
            return;
        } else
        if (!isDescription(caseDescription)) {
            renderErrorToast("Ingresa una descripción válida.");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
            return;
        }

        //Tipo de riesgo
        if (!caseRiskType) {
            renderErrorToast("El tipo de riesgo es obligatorio.");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
            return;
        } else
        if (!isNumericId(caseRiskType)) {
            renderErrorToast("Tipo de riesgo no válido.");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
            return;
        }

        const caseInformation = {
            title: caseTitle,
            description: caseDescription,
            idRiskType: caseRiskType,
            idRelationType: idCaseRelationType,//por mientras null
            idCaseToBeRelated: idCaseToBeRelated,//por mientras null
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

            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;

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
            renderErrorToast("Error al registrar el caso.");
            createCaseButton.disabled = false;
            createCaseButton.innerHTML = createCaseButtonInnerHTML;
        }

        //Activar el botón
        createCaseButton.disabled = false;
    }
}

/**
 * Función que registra el elemento customizado de la modal para crear un caso de riesgo ocupacional.
 */
const registerCreateCaseModal = () => {
    
    customElements.define("create-case-modal", CreateCaseModal);
}

export { registerCreateCaseModal };