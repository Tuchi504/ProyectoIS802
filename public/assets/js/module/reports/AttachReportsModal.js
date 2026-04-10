import { getRiskTypeBadge, getReportStateBadge, getUrgencyLevelIcon, getCaseStateBadge } from "../utils/row-styler.js";
import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { renderSuccessModal } from "../utils/SuccessModal.js";

/**
 * Clase que representa una ventana modal en la que se pueden anexar reportes a un caso.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/08
 * @date 2026/04/09
 */
class AttachReportsModal extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        this.modalId = this.getAttribute("data-modal-id");
        this.modalTitleId = this.getAttribute("data-modal-title-id");
        this.selectedReportsCountId = this.getAttribute("data-selected-reports-count-id");
        this.selectedReportsContainerId = this.getAttribute("data-selected-reports-container-id");
        this.searchCaseInputId = this.getAttribute("data-search-case-input-id");
        this.attachReportsSearchResultsCountId = this.getAttribute("data-attach-reports-search-results-count-id");
        this.searchResultsContainerId = this.getAttribute("data-search-results-container-id");
        this.attachReportsButtonId = this.getAttribute("data-attach-reports-button-id");
        this.apiUrlCasesSearchGet = this.getAttribute("data-api-url-cases-search-get");
        this.apiUrlReportAttachmentsPost = this.getAttribute("data-api-url-report-attachments-post");

        this.selectedReports = [];
        this.selectedCase = null;
        this.searchCasesTimeOut = null;

        this.innerHTML = `
<div class="modal fade" id="${this.modalId}" tabindex="-1" aria-labelledby="${this.modalTitleId}" aria-hidden="true">
    <div class="modal-dialog modal-fullscreen modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content border-0 shadow-lg">
            <!-- Modal Header -->
            <div class="modal-header border-bottom bg-light px-4 py-3">
                <div>
                    <h5 class="modal-title fw-bold text-dark d-flex align-items-center gap-2">Anexar Reportes a Caso</h5>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-0 bg-light">
                <div class="px-4 pt-4 mb-4">
                    <h6 class="fw-bold mb-3 d-flex align-items-center gap-2">Reportes seleccionados (<span id="${this.selectedReportsCountId}">3</span>)</h6>
                    <div class="d-flex flex-nowrap overflow-x-auto gap-3 pb-2 custom-scrollbar" id="${this.selectedReportsContainerId}">
                    </div>
                </div>
                <div class="sticky-top bg-light px-4 py-2 shadow-sm mb-2 top-0 z-1">
                    <h6 class="fw-bold mb-3">Buscar Caso Destino</h6>
                    <input type="text" class="form-control rounded-3 mb-3" placeholder="Escribe el título del caso para buscarlo" id="${this.searchCaseInputId}">
                    <h6 class="fw-bold mb-0 d-flex justify-content-between align-items-center">
                        Resultados de Búsqueda <span class="badge bg-primary rounded-pill small" id="${this.attachReportsSearchResultsCountId}">0</span>
                    </h6>
                </div>
                <div class="px-4 pb-4" id="${this.searchResultsContainerId}">
                    <div class="col-12 d-flex flex-column align-items-center justify-content-center py-4">
                        <span class="text-muted small mt-2 fw-bold">No se encontraron casos</span>
                    </div>
                </div>
            </div>
            <div class="modal-footer bg-white border-top p-4 d-flex justify-content-end">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                <button type="button" class="btn btn-primary" id="${this.attachReportsButtonId}" disabled>Anexar</button>
            </div>
        </div>
    </div>
</div>
        `;

        /**
         * Maneja el input de buscar casos con un delay de 800ms para evitar sobrecarga de peticiones.
         */
        const handleInputWithDelay = () => {

            clearTimeout(this.searchCasesTimeOut);

            this.searchCasesTimeOut = setTimeout(() => {
                this.renderSearchedCases();
            }, 800);
        }

        const searchCaseInput = this.querySelector(`#${this.searchCaseInputId}`);

        searchCaseInput.addEventListener("input", handleInputWithDelay);

        const attachReportsButton = this.querySelector(`#${this.attachReportsButtonId}`);

        attachReportsButton.addEventListener("click", async () => {

            await this.submitAttachReports();
        });

        const searchResultsContainer = this.querySelector(`#${this.searchResultsContainerId}`);

        /**
         * Maneja el cambio de estado de los radio buttons de los resultados de búsqueda.
         */
        searchResultsContainer.addEventListener("change", (event) => {
            
            if (event.target.type === "radio") {
                const caseId = event.target.value;
                this.selectedCase = caseId;
                this.updateAttachReportsButtonState();
            }

            const label = event.target.closest("label");

            if (label) {
                label.classList.add("border-primary", "border-1", "shadow-sm");
            }

            const labels = searchResultsContainer.querySelectorAll("label");
            labels.forEach((label) => {
                if (label !== event.target.closest("label")) {
                    label.classList.remove("border-primary", "border-1", "shadow-sm");
                }
            });
        });
    }

    /**
     * Método que se encarga de enviar la petición para anexar los reportes al caso seleccionado.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     */
    async submitAttachReports() {

        const attachReportsButton = this.querySelector(`#${this.attachReportsButtonId}`);

        attachReportsButton.disabled = true;

        const attachReportHTML = attachReportsButton.innerHTML;

        attachReportsButton.innerHTML = `
<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
Anexando...
        `;

        if (this.selectedReports.length === 0 || this.selectedCase === null) {
            attachReportsButton.innerHTML = attachReportHTML;
            attachReportsButton.disabled = false;
            return;
        }

        const idsReports = [];

        this.selectedReports.forEach((report) => {
            idsReports.push(report.getReportId());
        });

        const attachReportsData = {
            "idsReports": idsReports,
            "idCase": this.selectedCase
        };

        try {
            const response = await fetch(
                this.apiUrlReportAttachmentsPost,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(attachReportsData)
                }
            );    

            if (!response.ok) {
                throw new Error(`Error al anexar reportes: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al anexar reportes: ${responseData.message}`);
            }

            //Actualizar los reportRows
            this.selectedReports.forEach((report) => {
               
                const statusBadge = report.querySelector(".badge.badge-status");

                statusBadge.className = `badge badge-status ${getReportStateBadge("Anexado a caso")}`;
                statusBadge.innerHTML = `<i class="bi bi-circle-fill me-1"></i>Anexado a caso`;

                const inputCheckbox = report.querySelector("input[type='checkbox']");
                inputCheckbox.checked = false;
            });

            renderSuccessModal("Éxito", "Reportes anexados exitosamente.");

            this.selectedReports = [];
            this.selectedCase = null;

            const attachReportsModal = this.querySelector(`#${this.modalId}`);
            const modalInstance = bootstrap.Modal.getInstance(attachReportsModal);
            modalInstance.hide();

        } catch (error) {
            console.error(error);
            renderErrorToast("Error al anexar reportes");
            attachReportsButton.innerHTML = attachReportHTML;
            attachReportsButton.disabled = false;
        }
    }

    /**
     * Método que se encarga de actualizar el estado del botón de anexar reportes, depende de si un caso seleccionado.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     */
    updateAttachReportsButtonState() {

        const attachReportsButton = this.querySelector(`#${this.attachReportsButtonId}`);

        if (this.selectedReports.length === 0 || this.selectedCase === null) {
            attachReportsButton.disabled = true;
        } else {
            attachReportsButton.disabled = false;
        }
    }

    /**
     * Método que se encarga de settear los reportes a ser anexados a un caso, actualiza el contador de reportes seleccionados y renderiza los reportes seleccionados.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     * @param {Array<ReportRow>} selectedReports Array con los elementos ReportRow que contienen la información de los reportes seleccionados para ser anexados.
     */
    setSelectedReports(selectedReports) {

        this.selectedReports = selectedReports;

        const selectedReportsCount = this.querySelector(`#${this.selectedReportsCountId}`);

        selectedReportsCount.textContent = this.selectedReports.length;

        this.rederSelectedReports();
        this.updateAttachReportsButtonState();
    }

    /**
     * Método que se encarga de renderizar los reportes seleccionados en forma de cards que contienen su información básica para facilitar su identificación.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     */
    rederSelectedReports() {

        const selectedReportsContainer = this.querySelector(`#${this.selectedReportsContainerId}`);

        let selectedReportsHTML = "";   

        if (this.selectedReports.length === 0) {
            selectedReportsHTML = "<p class='text-center'>No hay reportes seleccionados</p>";
        } else {
            this.selectedReports.forEach((report) => {
                
                const reportId = report.reportId;
                const reportDate = report.reportDate;
                const risksTypes = report.riskTypes;
                const evidenceCount = report.evidenceCount;
                const reportState = report.reportState;

                selectedReportsHTML += `
<div class="col-10 col-md-5 col-lg-4 flex-shrink-0">
    <div class="card h-100 border-0 shadow-sm rounded-3">
        <div class="card-body p-3">
            <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="fw-bold small">#${reportId}</span>
                <span class="text-muted small align-middle">${reportDate}</span>
            </div>
            <div class="d-flex gap-1 mb-2 flex-wrap">
            ${risksTypes.map((riskType) => {
                return `<span class="badge ${getRiskTypeBadge(riskType)}">${riskType}</span>`
            }).join("")}
            </div>
            <div class="d-flex justify-content-between align-items-center mt-2">
                <div class="text-muted small mt-2 d-flex align-items-center gap-1 fw-bold">${evidenceCount} evidencias</div>
                <div class="d-flex justify-content-end">
                    <span class="badge ${getReportStateBadge(reportState)}">${reportState}</span>
                </div>
            </div>
        </div>
    </div>
</div>
                `;
            });
        }

        selectedReportsContainer.innerHTML = selectedReportsHTML;
    }

    /**
     * Método que se encarga de realizar la petición al backend para buscar casos cuyo título coincida o se parezca a lo ingresado por el usuario.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     * @returns {Promise<Array<Object>>} Array con la información de los casos coincidentes.
     */
    async searchCases() {

        const searchCaseInput = this.querySelector(`#${this.searchCaseInputId}`);

        const searchCase = searchCaseInput.value;

        if (searchCase.length === 0) {
            return [];
        }

        const apiURL = new URL(`${window.location.origin}${this.apiUrlCasesSearchGet}`);

        apiURL.searchParams.append("title", searchCase);

        try {
            const response = await fetch(apiURL);

            if (!response.ok) {
                throw new Error(`Error al buscar casos: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al buscar casos: ${responseData.message}`);
            }

            const searchedCases = responseData.data;

            return searchedCases;
        } catch (error) {
            console.error(error);
            return [];
        }
    }

    /**
     * Método que se encarga de renderizar los casos encontrados en forma de cards, las cuales contienen su información básica, pudiendo así también seleccionar una de ellas.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/08
     * @date 2026/04/09
     */
    async renderSearchedCases() {

        this.selectedCase = null;
        this.updateAttachReportsButtonState();

        const searchResultsContainer = this.querySelector(`#${this.searchResultsContainerId}`);
        const searchResultsCount = this.querySelector(`#${this.attachReportsSearchResultsCountId}`);

        searchResultsContainer.innerHTML = "";
        searchResultsCount.textContent = "0";

        searchResultsContainer.innerHTML = `
<div class="col-12 d-flex flex-column align-items-center justify-content-center py-4">
    <div class="spinner-border text-primary shadow-sm" role="status"></div>
    <span class="text-muted small mt-2 fw-semibold">Buscando casos...</span>
</div>
        `;

        const searchedCases = await this.searchCases();

        if (searchedCases.length !== 0) {
            
            searchResultsContainer.innerHTML = "";
            searchResultsCount.textContent = searchedCases.length;

            searchedCases.forEach((searchedCase) => {

                const caseId = searchedCase.id;
                const caseTitle = searchedCase.title;
                const caseCreatedAt = convertUTCToHondurasTime(searchedCase.date);
                const caseUrgencyLevel = searchedCase.urgency;
                const caseRiskType = searchedCase.risk;
                const caseState = searchedCase.state;
                const caseReportsCount = searchedCase.totalReports;

                searchResultsContainer.innerHTML += `
<label class="card rounded-3 cursor-pointer transition-all position-relative overflow-hidden mb-3">
    <input class="d-none" type="radio" name="selected_case" value="${caseId}">
    <div class="card-body p-4">
        <div class="d-flex justify-content-between align-items-start mb-2">
            <div>
                <span class="fw-bold text-dark me-2">#${caseId}</span>
                <span class="text-muted small ms-2"><i class="bi bi-calendar-event"></i> ${caseCreatedAt}</span>
            </div>
        </div>
        <h6 class="fw-bold text-dark text-truncate mb-3">${caseTitle}</h6>
        <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span class="${getUrgencyLevelIcon(caseUrgencyLevel)}">${caseUrgencyLevel}</span>
            <span class="badge ${getRiskTypeBadge(caseRiskType)}">${caseRiskType}</span>
            <span class="badge ${getCaseStateBadge(caseState)}">${caseState}</span>
        </div>
        <span class="small">${caseReportsCount} reportes asociados actualmente</span>
    </div>
</label>
                `;
            });

        } else {
            searchResultsContainer.innerHTML = `
<div class="col-12 d-flex flex-column align-items-center justify-content-center py-4">
    <span class="text-muted small mt-2 fw-bold">No se encontraron casos</span>
</div>
`;
            searchResultsCount.textContent = "0";
            this.selectedCase = null;
            this.updateAttachReportsButtonState();
        }
    }
}

/**
 * Función que registra al componente attach-reports-modal como elemento customizado.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/08
 * @date 2026/04/09
 */
const registerAttachReportsModal = () => {

    customElements.define("attach-reports-modal", AttachReportsModal);
}

export { registerAttachReportsModal };