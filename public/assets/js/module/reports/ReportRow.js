/**
 * Clase que representa a un componente de fila de reporte anónimo.
 * @author jesus.zepeda@unah.hn
 * @version 5.0
 * @since 2026/03/16
 * @date 2026/04/01
 */
class ReportRow extends HTMLElement {

    constructor() {
        super();
        this.reportId = null;
        this.reportDate = null;
        this.riskTypes = [];
        this.evidenceCount = null;
        this.reportState = null;
        this.viewReportButton = null;
        this.apiUrlReportEvidencesGet = null;
        this.caseCreatedHandler = null;
        this.reportDiscardedHandler = null;
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.reportId = this.getAttribute("data-report-id");
        this.reportDate = this.getAttribute("data-report-date");
        this.riskTypes = this.getAttribute("data-report-risk-types").split(",");
        this.evidenceCount = this.getAttribute("data-report-evidence-count");
        this.reportState = this.getAttribute("data-report-state");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        this.style.display = "contents";

        this.innerHTML = `
<label for="report-checkbox-${this.reportId}">  
    <div id="report-row-${this.reportId}" class="report-row">
        <div class="report-cell report-id">
            <input type="checkbox" id="report-checkbox-${this.reportId}" class="report-checkbox">
            <i class="bi bi-hash text-primary"></i>
            <span>${this.reportId}</span>
        </div>
        <div class="report-cell report-date">
            <i class="bi bi-calendar-event text-secondary"></i>
            <span>${this.reportDate}</span>
        </div>
        <div class="report-cell report-risk-type d-flex gap-1 align-items-center flex-wrap">
            ${this.riskTypes.map(riskType => {
                return `<span class="badge badge-risk-type ${this.getRiskTypeBadge(riskType)}">${riskType}</span>`;
            }).join("")}
        </div>
        <div class="report-cell report-evidence">
            <i class="bi bi-paperclip text-secondary"></i>
            <span>${this.evidenceCount}</span>
        </div>
        <div class="report-cell report-status">
            <span class="badge badge-status ${this.getReportStateBadge(this.reportState)}"><i class="bi bi-circle-fill me-1"></i>${this.reportState}</span>
        </div>
        <div class="report-cell report-actions">
            <button class="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"><i class="bi bi-eye"></i> Ver</button>
        </div>
    </div>
</label>        
        `;

        //Handler o listener para cuando se crea un caso
        this.caseCreatedHandler = (event) => {
            //Si el reporte actual está incluido en los reportes del caso creado
            if (event.detail.reportsIds.includes(this.reportId)) {
                //Actualiza el estado del reporte
                this.reportState = "Anexado a caso";
                //Actualiza el badge de estado
                const statusBadge = this.querySelector(`.badge-status`);
                if (statusBadge) {
                    statusBadge.className = `badge badge-status ${this.getReportStateBadge(this.reportState)}`;
                    statusBadge.innerHTML = `<i class="bi bi-circle-fill me-1"></i>${this.reportState}`;
                }
            }
        }

        //Agrega el handler o listener para cuando se crea un caso
        document.addEventListener("case-created-successfully", this.caseCreatedHandler);

        //Handler o listener para cuando se descarta un reporte
        this.reportDiscardedHandler = (event) => {
            //Si el reporte actual fue descartado
            if (event.detail.reportId === this.reportId) {
                //Actualiza el estado del reporte
                this.reportState = "Descartado";
                //Actualiza el badge de estado
                const statusBadge = this.querySelector(`.badge-status`);
                if (statusBadge) {
                    statusBadge.className = `badge badge-status ${this.getReportStateBadge(this.reportState)}`;
                    statusBadge.innerHTML = `<i class="bi bi-circle-fill me-1"></i>${this.reportState}`;
                }
            }
        }

        //Agrega el handler o listener para cuando se descarta un reporte
        document.addEventListener("report-discarded", this.reportDiscardedHandler);

        this.viewReportButton = this.querySelector(`.report-actions button`);

        //Listener para cuando se hace click en el boton de ver reporte
        this.viewReportButton.addEventListener("click", async () => {
            //Crea el elemento customizado de la modal de ver reporte
            const viewReportModal = document.createElement("view-report-modal");

            viewReportModal.setAttribute("data-modal-id", "view-report-modal");
            viewReportModal.setAttribute("data-modal-title-id", "view-report-modal-title");
            viewReportModal.setAttribute("data-report-in-review-alert-id", "report-in-review-alert");
            viewReportModal.setAttribute("data-description-textarea-id", "report-description-textarea");
            viewReportModal.setAttribute("data-evidences-container-id", "report-evidences-container");
            viewReportModal.setAttribute("data-advanced-info-accordion-id", "report-advanced-info-accordion");
            viewReportModal.setAttribute("data-advanced-info-collapse-id", "report-advanced-info-collapse");
            viewReportModal.setAttribute("data-risk-types-container-id", "report-risk-types-container");
            viewReportModal.setAttribute("data-user-location-paragraph-id", "user-location-paragraph");
            viewReportModal.setAttribute("data-reportant-user-agent-paragraph-id", "reportant-user-agent-paragraph");
            viewReportModal.setAttribute("data-discard-report-button-id", "discard-report-button-modal");
            viewReportModal.setAttribute("data-create-case-button-id", "create-case-button-modal");
            viewReportModal.setAttribute("data-create-case-modal-id", "create-case-modal");
            viewReportModal.setAttribute("data-api-url-report-evidences-get", this.apiUrlReportEvidencesGet);
            viewReportModal.setAttribute("data-api-url-unlock-report", "/api/reports/post/unlock/");

            document.body.appendChild(viewReportModal);

            //Obtiene la modal contenida en el elemento customizado de ver reporte
            const viewModalReportElement = viewReportModal.querySelector(`#${viewReportModal.modalId}`);

            const viewModalReportInstance = new bootstrap.Modal(viewModalReportElement);

            viewModalReportInstance.show();
            //Establece la información de la modal de ver reporte de acuerdo a la fila de reporte actual
            await viewReportModal.setModalInformation(this);
            //Obtiene los botones de descartar evidencias
            const discardEvidenceButtonsInformation = viewReportModal.getDiscardEvidenceButtonsInformation();

            //Banderas para saber si se está yendo a otro modal mientra se cierra la modal de ver reporte
            let isTransitioning = false;

            //Listener para cuando se cierra la modal de ver reporte
            viewReportModal.addEventListener("hidden.bs.modal", () => {
                //Si no se está yendo a otra modal, se elimina la modal de ver reporte y se envía petición para desbloquear el reporte
                if (!isTransitioning) {
                    //Envía petición para desbloquear el reporte
                    viewReportModal.unlockReport();
                    //Elimina la modal de ver reporte
                    viewReportModal.remove();
                }
            });

            //Obtiene el boton de crear caso
            const createCaseButton = viewReportModal.querySelector(`#${viewReportModal.createCaseButtonId}`);

            //Listener para cuando se hace click en el boton de crear caso en la modal de ver reporte
            createCaseButton.addEventListener("click", async () => {

                //Indica que se está yendo a otra modal
                isTransitioning = true;

                viewModalReportInstance.hide();

                //Crea el elemento customizado de la modal de crear caso
                const createCaseModal = document.createElement("create-case-modal");

                createCaseModal.setAttribute("data-modal-id", "create-case-modal");
                createCaseModal.setAttribute("data-view-report-modal-id", "view-report-modal");
                createCaseModal.setAttribute("data-modal-title-id", "create-case-modal-title");
                createCaseModal.setAttribute("data-number-of-reports-span-id", "number-of-reports-span");
                createCaseModal.setAttribute("data-case-reports-ids-container-id", "case-reports-ids-container");
                createCaseModal.setAttribute("data-case-title-input-id", "case-title-input");
                createCaseModal.setAttribute("data-case-description-textarea-id", "case-description-textarea");
                createCaseModal.setAttribute("data-case-risk-types-select-id", "case-risk-types-select");
                createCaseModal.setAttribute("data-register-case-relation-button-id", "register-case-relation-button");
                createCaseModal.setAttribute("data-case-suggestions-container-id", "case-suggestions-container");
                createCaseModal.setAttribute("data-case-relation-inputs-name", "case-relation-inputs");
                createCaseModal.setAttribute("data-create-case-button-id", "create-case-button-form");
                createCaseModal.setAttribute("data-api-url-cases-suggestions-post", "/api/cases-suggestions/post/");
                createCaseModal.setAttribute("data-api-url-risk-types-get", "/api/risk-types/get/");
                createCaseModal.setAttribute("data-api-url-case-types-relation-get", "/api/case-types-relation/get/");
                createCaseModal.setAttribute("data-api-url-cases-post", "/api/cases/post/");

                document.body.appendChild(createCaseModal);

                const createCaseModalElement = createCaseModal.querySelector(`#${createCaseModal.modalId}`);
                const createCaseModalInstance = new bootstrap.Modal(createCaseModalElement);

                createCaseModalInstance.show();
                //Establece la información de la modal de crear junto con los identificadores de los reportes que serán anexados al caso
                await createCaseModal.setModalInformation([this.getReportId()]);

                let isCaseCreated = false;

                //Listener para cuando se crea un caso
                const caseCreatedSuccessfullyListener = (event) => {
                    //Si el reporte actual está incluido en los identificadores de los reportes creados
                    if (event.detail.reportsIds.includes(this.getReportId())) {

                        isCaseCreated = true;
                    }
                };
                //Agrega el listener para cuando se crea un caso, solo se escucha una vez
                document.addEventListener("case-created-successfully", caseCreatedSuccessfullyListener, { once: true });

                //Listener para cuando se oculta la modal de crear caso
                createCaseModal.addEventListener("hidden.bs.modal", async () => {
                    createCaseModal.remove();

                    document.removeEventListener("case-created-successfully", caseCreatedSuccessfullyListener);
                    //Indica que ya no se está yendo a otra modal
                    isTransitioning = false;

                    viewModalReportInstance.show();
                    //Si se creó un caso, se actualiza la información de la modal de ver reporte
                    if (isCaseCreated) {
                        await viewReportModal.setModalInformation(this);
                    }
                });
            });

            //Obtiene el boton de descartar reporte
            const discardReportButton = viewReportModal.querySelector(`#${viewReportModal.discardReportButtonId}`);

            discardReportButton.addEventListener("click", () => {

                //Indica que se está yendo a otra modal
                isTransitioning = true;

                viewModalReportInstance.hide();

                const discardResourceModal = document.createElement("discard-resource-modal");

                discardResourceModal.setAttribute("data-modal-id", "discard-resource-modal");
                discardResourceModal.setAttribute("data-modal-title-text", `Descartar reporte #${this.getReportId()}`);
                discardResourceModal.setAttribute("data-justification-textarea-id", "discard-resource-modal-justification-textarea");
                discardResourceModal.setAttribute("data-evidences-container-id", "files-container");
                discardResourceModal.setAttribute("data-file-input-id", "file-input");
                discardResourceModal.setAttribute("data-image-input-id", "image-input");
                discardResourceModal.setAttribute("data-video-input-id", "video-input");
                discardResourceModal.setAttribute("data-audio-input-id", "audio-input");
                discardResourceModal.setAttribute("data-discard-button-id", "discard-button");
                discardResourceModal.setAttribute("data-resource-to-discard", "report");
                discardResourceModal.setAttribute("data-resource-id", this.getReportId());
                discardResourceModal.setAttribute("data-api-url-discard-resource", "/api/reports/post/discard/");

                document.body.appendChild(discardResourceModal);

                const discardResourceModalElement = discardResourceModal.querySelector(`#${discardResourceModal.modalId}`);
                const discardResourceModalInstance = new bootstrap.Modal(discardResourceModalElement);

                discardResourceModalInstance.show();

                let isReportDiscarded = false;

                const reportDiscardedListener = (event) => {
                    if (event.detail.reportId === this.getReportId()) {
                        isReportDiscarded = true;
                    }
                };

                document.addEventListener("report-discarded", reportDiscardedListener, { once: true });

                discardResourceModal.addEventListener("hidden.bs.modal", async () => {
                    discardResourceModal.remove();

                    document.removeEventListener("report-discarded", reportDiscardedListener);
                    //Indica que ya no se está yendo a otra modal
                    isTransitioning = false;

                    viewModalReportInstance.show();
                    //Si se descartó el reporte, se actualiza la información de la modal de ver reporte
                    if (isReportDiscarded) {
                        await viewReportModal.setModalInformation(this);
                    }
                });
            });

            //Listener para cuando se hace click en los botones de descartar evidencias
            discardEvidenceButtonsInformation.forEach((discardEvidenceButtonInformation) => {
                discardEvidenceButtonInformation.button.addEventListener("click", async () => {
                    //Indica que se está yendo a otra modal
                    isTransitioning = true;
                    //Cierra la modal de ver reporte
                    viewModalReportInstance.hide();
                    const discardResourceModal = document.createElement("discard-resource-modal");

                    discardResourceModal.setAttribute("data-modal-id", "discard-resource-modal");
                    discardResourceModal.setAttribute("data-modal-title-text", `Descartar evidencia #${discardEvidenceButtonInformation.evidenceId} del reporte #${this.getReportId()}`);
                    discardResourceModal.setAttribute("data-justification-textarea-id", "discard-resource-modal-justification-textarea");
                    discardResourceModal.setAttribute("data-evidences-container-id", "files-container");
                    discardResourceModal.setAttribute("data-file-input-id", "file-input");
                    discardResourceModal.setAttribute("data-image-input-id", "image-input");
                    discardResourceModal.setAttribute("data-video-input-id", "video-input");
                    discardResourceModal.setAttribute("data-audio-input-id", "audio-input");
                    discardResourceModal.setAttribute("data-discard-button-id", "discard-button");
                    discardResourceModal.setAttribute("data-resource-to-discard", "evidence");
                    discardResourceModal.setAttribute("data-resource-id", discardEvidenceButtonInformation.evidenceId);
                    discardResourceModal.setAttribute("data-api-url-discard-resource", "/api/report-evidences/post/discard/");

                    document.body.appendChild(discardResourceModal);

                    const discardResourceModalElement = discardResourceModal.querySelector(`#${discardResourceModal.modalId}`);
                    const discardResourceModalInstance = new bootstrap.Modal(discardResourceModalElement);

                    discardResourceModalInstance.show();

                    let isEvidenceDiscarded = false;

                    const evidenceDiscardedListener = (event) => {
                        if (event.detail.evidenceId == discardEvidenceButtonInformation.evidenceId) {
                            isEvidenceDiscarded = true;
                        }
                    };

                    document.addEventListener("evidence-discarded", evidenceDiscardedListener, { once: true });

                    //Listener para cuando se cierra la modal de descartar evidencia
                    discardResourceModal.addEventListener("hidden.bs.modal", async () => {
                        document.removeEventListener("evidence-discarded", evidenceDiscardedListener);
                        //Elimina la modal de descartar evidencia
                        discardResourceModal.remove();
                        //Indica que ya no se está yendo a otra modal
                        isTransitioning = false;
                        //Muestra la modal de ver reporte
                        viewModalReportInstance.show();
                        //Si se descartó la evidencia, se actualiza la información de la modal de ver reporte
                        if (isEvidenceDiscarded) {

                            await viewReportModal.setModalInformation(this);
                        }
                    });
                });
            });
        });
    }

    /**
     * Método que se ejecuta cuando el elemento customizado es eliminado del DOM.
     */
    disconnectedCallback() {
        //Elimina el listener para cuando se crea un caso
        document.removeEventListener("case-created-successfully", this.caseCreatedHandler);
    }

    /**
     * Método que obtiene el ID del reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/22
     * @date 2026/03/22
     * @returns {string} ID del reporte de la fila.
     */
    getReportId() {

        return this.reportId;
    }

    /**
     * Método que obtiene la clase del badge según el tipo de riesgo.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/21
     * @date 2026/03/21
     * @param {string} riskType Tipo de riesgo.
     * @returns {string} Clase del badge según el tipo de riesgo.
     */
    getRiskTypeBadge(riskType) {

        switch (riskType) {
            case "Mecánico":
                return "badge-risk-mecanico";
            case "Por incendio":
                return "badge-risk-incendio";
            case "Químico":
                return "badge-risk-quimico";
            case "Locativo":
                return "badge-risk-locativo";
            case "Por ruido":
                return "badge-risk-ruido";
            case "Por iluminación":
                return "badge-risk-iluminacion";
            case "Ergonómico":
                return "badge-risk-ergonomico";
        }
    }

    /**
     * Método que obtiene la clase del badge según el estado del reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/17
     * @date 2026/03/17
     * @param {string} reportState Estado del reporte.
     * @returns {string} Clase del badge que estiliza según el estado del reporte.
     */
    getReportStateBadge(reportState) {

        switch (reportState) {
            case "Nuevo":
                return "badge-new";
            case "Pendiente":
                return "badge-pending";
            case "Anexado a caso":
                return "badge-attached";
            case "Descartado":
                return "badge-discarded";
        }
    }

    /**
     * Método que obtiene el botón de ver reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/22
     * @date 2026/03/22
     * @returns {HTMLButtonElement} Botón de ver reporte.
     */
    getViewReportButton() {
        return this.viewReportButton;
    }
}

/**
 * Función  que registra el componente ReportRow en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/16
 * @date 2026/03/16
 */
const registerReportRow = () => {

    customElements.define("report-row", ReportRow);
}

export { registerReportRow };