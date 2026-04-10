import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import CaseDetail from "./CaseDetail.js";
import { getRiskTypeBadge, getUrgencyLevelIcon, getCaseStateBadge } from "../utils/row-styler.js";

/**
 * Clase que representa a una ventana modal de Bootstrap en la cual se visualiza la información asociado al caso.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/04/01
 * @date 2026/04/07
 */
class ViewCaseModal extends HTMLElement {

    constructor() {
        super();
        this.modalId = null;
        this.modalTitleId = null;
        this.caseInReviewAlertId = null;
        this.caseUrgencyBadgeId = null;
        this.caseRiskTypeBadgeId = null;
        this.caseStateBadgeId = null;
        this.viewReportReadonlyOffcanvasId = null;

        this.case = null;
        this.caseRow = null;
        this.apiUrlCaseDetailGet = null;
        this.apiUrlUnlockCasePost = null;
        this.caseHistory = [];
        this.isDetachingReport = false;
    }

    /**
     * Método que se ejecuta cuando el custom element se inserta en el DOM.
     */
    connectedCallback() {
        this.modalId = this.getAttribute("data-modal-id");
        this.modalTitleId = this.getAttribute("data-modal-title-id");
        this.caseInReviewAlertId = this.getAttribute("data-case-in-review-alert-id");
        this.caseUrgencyBadgeId = this.getAttribute("data-case-urgency-badge-id");
        this.caseRiskTypeBadgeId = this.getAttribute("data-case-risk-type-badge-id");
        this.caseStateBadgeId = this.getAttribute("data-case-state-badge-id");
        this.apiUrlCaseDetailGet = this.getAttribute("data-api-url-case-detail-get");
        this.apiUrlUnlockCasePost = this.getAttribute("data-api-url-unlock-case-post");
        this.viewReportReadonlyOffcanvasId = this.getAttribute("data-view-report-readonly-offcanvas-id");

        //IDs para la pestaña de información general del caso
        this.caseGeneralInfoTabContentId = this.getAttribute("data-case-general-info-tab-content-id");
        this.caseDescriptionTextId = this.getAttribute("data-case-description-text-id");
        this.caseCreatedAtTextId = this.getAttribute("data-case-created-at-text-id");
        this.caseCreatedByTextId = this.getAttribute("data-case-created-by-text-id");
        this.assignmentContainerId = this.getAttribute("data-assignment-container-id");
        this.assignMeButtonId = this.getAttribute("data-assign-me-button-id");
        this.apiUrlAssignCaseToMePut = this.getAttribute("data-api-url-assign-case-to-me-put");

        //IDs para la pestaña de reportes asociados
        this.caseReportsTabContentId = this.getAttribute("data-case-reports-tab-content-id");
        this.caseReportsListContainerId = this.getAttribute("data-case-reports-list-container-id");

        this.detachReportModalId = this.getAttribute("data-detach-report-modal-id");
        this.detachReportModalTitleText = this.getAttribute("data-detach-report-modal-title-text");
        this.detachReportJustificationTextareaId = this.getAttribute("data-detach-report-justification-textarea-id");
        this.detachReportEvidencesContainerId = this.getAttribute("data-detach-report-evidences-container-id");
        this.detachReportFileInputId = this.getAttribute("data-detach-report-file-input-id");
        this.detachReportImageInputId = this.getAttribute("data-detach-report-image-input-id");
        this.detachReportVideoInputId = this.getAttribute("data-detach-report-video-input-id");
        this.detachReportDiscardButtonId = this.getAttribute("data-detach-report-discard-button-id");
        this.apiUrlDetachReportPost = this.getAttribute("data-api-url-detach-report-post");

        //IDs para la pestaña de casos relacionados
        this.caseRelationsTabContentId = this.getAttribute("data-case-relations-tab-content-id");
        this.parentCaseContainerId = this.getAttribute("data-parent-case-container-id");
        this.childrenCasesContainerId = this.getAttribute("data-children-cases-container-id");

        //IDs para la pestaña de notas
        this.caseNotesTabContentId = this.getAttribute("data-case-notes-tab-content-id");
        this.caseNotesContainerId = this.getAttribute("data-case-notes-container-id");
        this.caseNotesAlertId = this.getAttribute("data-case-notes-alert-id");
        this.newCaseNoteTextareaId = this.getAttribute("data-new-case-note-textarea-id");
        this.apiUrlAddCaseNotePost = this.getAttribute("data-api-url-add-case-note-post");
        this.submitNoteButtonId = this.getAttribute("data-submit-note-button-id");

        //IDs para la pestaña de solución del caso
        this.caseSolutionTabContentId = this.getAttribute("data-case-solution-tab-content-id");
        this.solutionSuccessViewContainerId = this.getAttribute("data-solution-success-view-container-id");
        this.caseSolutionDateSpanId = this.getAttribute("data-case-solution-date-span-id");
        this.caseSolutionUserSpanId = this.getAttribute("data-case-solution-user-span-id");
        this.solutionDescriptionTextId = this.getAttribute("data-solution-description-text-id");
        this.solutionEvidencesCountSpanId = this.getAttribute("data-solution-evidences-count-span-id");
        this.solutionEvidencesContainerId = this.getAttribute("data-solution-evidences-container-id");
        this.caseNotAssignedToMeAlertId = this.getAttribute("data-case-not-assigned-to-me-alert-id");
        this.solutionAlertId = this.getAttribute("data-solution-alert-id");
        this.solutionFormViewId = this.getAttribute("data-solution-form-view-id");
        this.solutionDescriptionTextareaId = this.getAttribute("data-solution-description-textarea-id");
        this.uploadedSolutionEvidencesContainerId = this.getAttribute("data-uploaded-solution-evidences-container-id");
        this.fileInputId = this.getAttribute("data-file-input-id");
        this.imageInputId = this.getAttribute("data-image-input-id");
        this.videoInputId = this.getAttribute("data-video-input-id");
        this.audioInputId = this.getAttribute("data-audio-input-id");
        this.registerCaseSolutionButtonId = this.getAttribute("data-register-case-solution-button-id");
        this.apiUrlCaseSolutionPost = this.getAttribute("data-api-url-case-solution-post");

        //IDs para el offcanvas de ver un reporte
        this.offcavasId = this.getAttribute("data-off-canvas-id");
        this.reportIdSpanId = this.getAttribute("data-report-id-span-id");
        this.createdAtTextId = this.getAttribute("data-created-at-text-id");
        this.riskTypesContainerId = this.getAttribute("data-risk-types-container-id");
        this.descriptionTextId = this.getAttribute("data-description-text-id");
        this.advancedInfoAccordionId = this.getAttribute("data-advanced-info-accordion-id");
        this.advancedInfoCollapseId = this.getAttribute("data-advanced-info-collapse-id");
        this.userLocationParagraphId = this.getAttribute("data-user-location-paragraph-id");
        this.reportantUserAgentParagraphId = this.getAttribute("data-reportant-user-agent-paragraph-id");
        this.reportEvidencesContainerId = this.getAttribute("data-report-evidences-container-id");
        this.apiUrlReportEvidencesGet = this.getAttribute("data-api-url-report-evidences-get");

        this.style.display = "contents";

        this.innerHTML = `
<div class="modal fade" id="${this.modalId}" tabindex="-1" aria-labelledby="${this.modalTitleId}" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-fullscreen modal-dialog-scrollable">
        <div class="modal-content">
            <div class="modal-header bg-light">
                <div class="d-flex flex-column w-100">
                    <div class="d-flex justify-content-between align-items-start w-100 mb-2">
                        <div class="d-flex align-items-center flex-wrap gap-3">
                            <button type="button" class="btn btn-outline-secondary btn-sm d-none" id="${this.modalId}-back-button"><i class="bi bi-arrow-left"></i> Volver</button>
                            <div class="d-flex flex-wrap align-items-center gap-3">
                                <h4 class="modal-title mb-0 d-flex align-items-center gap-2 text-dark" id="${this.modalTitleId}"></h4>
                                <div class="d-flex align-items-center flex-wrap gap-2">
                                    <span id="${this.caseUrgencyBadgeId}" class="badge"></span>
                                    <span id="${this.caseRiskTypeBadgeId}" class="badge"></span>
                                    <span id="${this.caseStateBadgeId}" class="badge"></span>
                                </div>
                            </div>
                        </div>
                        <button type="button" class="btn-close mt-1" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="w-100 d-none" id="${this.caseInReviewAlertId}">
                    </div>
                </div>
            </div>
            <div class="modal-body p-0 bg-white d-flex flex-column overflow-hidden">
                <ul class="nav nav-tabs nav-justified px-0 pt-0 bg-light shadow-sm border-bottom-0" id="caseModalTabs" role="tablist">
                    <li class="nav-item">
                        <button class="nav-link active fw-bold py-3 text-dark" id="general-tab" data-bs-toggle="tab" data-bs-target="#general-tab-pane" type="button" role="tab" aria-controls="general-tab-pane" aria-selected="true">General</button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link fw-bold py-3 text-dark" id="reports-tab" data-bs-toggle="tab" data-bs-target="#reports-tab-pane" type="button" role="tab" aria-controls="reports-tab-pane" aria-selected="false">Reportes Asociados</button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link fw-bold py-3 text-dark" id="relations-tab" data-bs-toggle="tab" data-bs-target="#relations-tab-pane" type="button" role="tab" aria-controls="relations-tab-pane" aria-selected="false">Casos Relacionados</button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link fw-bold py-3 text-dark" id="notes-tab" data-bs-toggle="tab" data-bs-target="#notes-tab-pane" type="button" role="tab" aria-controls="notes-tab-pane" aria-selected="false">Seguimiento</button>
                    </li>
                    <li class="nav-item">
                        <button class="nav-link fw-bold py-3 text-dark" id="solution-tab" data-bs-toggle="tab" data-bs-target="#solution-tab-pane" type="button" role="tab" aria-controls="solution-tab-pane" aria-selected="false">Solución</button>
                    </li>
                </ul>
                <div class="tab-content flex-grow-1 overflow-hidden" id="caseModalTabsContent">
                    <div class="tab-pane fade show active p-4 h-100 overflow-y-auto" id="general-tab-pane" role="tabpanel" aria-labelledby="general-tab" tabindex="0">
                        <case-general-info id="${this.caseGeneralInfoTabContentId}"
                            data-case-description-text-id="${this.caseDescriptionTextId}"
                            data-case-created-at-text-id="${this.caseCreatedAtTextId}"
                            data-case-created-by-text-id="${this.caseCreatedByTextId}"
                            data-assignment-container-id="${this.assignmentContainerId}"
                            data-assign-me-button-id="${this.assignMeButtonId}"
                            data-api-url-assign-case-to-me-put="${this.apiUrlAssignCaseToMePut}"
                        ></case-general-info>
                    </div>
                    <div class="tab-pane fade p-4 h-100 overflow-y-auto" id="reports-tab-pane" role="tabpanel" aria-labelledby="reports-tab" tabindex="0">
                        <case-reports-tab id="${this.caseReportsTabContentId}"
                            data-case-reports-list-container-id="${this.caseReportsListContainerId}"
                            data-view-report-readonly-offcanvas-id="${this.viewReportReadonlyOffcanvasId}"

                            data-detach-report-modal-id = "${this.detachReportModalId}"
                            data-detach-report-modal-title-text = "${this.detachReportModalTitleText}"
                            data-detach-report-justification-textarea-id = "${this.detachReportJustificationTextareaId}"
                            data-detach-report-evidences-container-id = "${this.detachReportEvidencesContainerId}"
                            data-detach-report-file-input-id = "${this.detachReportFileInputId}"
                            data-detach-report-image-input-id = "${this.detachReportImageInputId}"
                            data-detach-report-video-input-id = "${this.detachReportVideoInputId}"
                            data-detach-report-discard-button-id = "${this.detachReportDiscardButtonId}"
                            data-api-url-detach-report-post = "${this.apiUrlDetachReportPost}"
                        ></case-reports-tab>
                    </div>
                    <div class="tab-pane fade p-4 h-100 overflow-y-auto" id="relations-tab-pane" role="tabpanel" aria-labelledby="relations-tab" tabindex="0">
                        <case-relations-tab id="${this.caseRelationsTabContentId}"
                            data-parent-case-container-id="${this.parentCaseContainerId}"
                            data-children-cases-container-id="${this.childrenCasesContainerId}"
                        ></case-relations-tab>
                    </div>
                    <div class="tab-pane fade p-4 h-100" id="notes-tab-pane" role="tabpanel" aria-labelledby="notes-tab" tabindex="0">
                        <case-notes id="${this.caseNotesTabContentId}"
                            data-case-notes-container-id="${this.caseNotesContainerId}"
                            data-case-notes-alert-id="${this.caseNotesAlertId}"
                            data-new-case-note-textarea-id="${this.newCaseNoteTextareaId}"
                            data-api-url-add-case-note-post="${this.apiUrlAddCaseNotePost}"
                            data-submit-note-button-id="${this.submitNoteButtonId}"
                        ></case-notes>
                    </div>
                    <div class="tab-pane fade p-4 h-100" id="solution-tab-pane" role="tabpanel" aria-labelledby="solution-tab" tabindex="0">
                        <case-solution-form id="${this.caseSolutionTabContentId}"
                            data-solution-success-view-container-id="${this.solutionSuccessViewContainerId}"
                            data-case-solution-date-span-id="${this.caseSolutionDateSpanId}"
                            data-case-solution-user-span-id="${this.caseSolutionUserSpanId}"
                            data-solution-description-text-id="${this.solutionDescriptionTextId}"
                            data-solution-evidences-count-span-id="${this.solutionEvidencesCountSpanId}"
                            data-solution-evidences-container-id="${this.solutionEvidencesContainerId}"
                            data-case-not-assigned-to-me-alert-id="${this.caseNotAssignedToMeAlertId}"
                            data-solution-alert-id="${this.solutionAlertId}"
                            data-solution-form-view-id="${this.solutionFormViewId}"
                            data-solution-description-textarea-id="${this.solutionDescriptionTextareaId}"
                            data-uploaded-solution-evidences-container-id="${this.uploadedSolutionEvidencesContainerId}"
                            data-file-input-id="${this.fileInputId}"
                            data-image-input-id="${this.imageInputId}"
                            data-video-input-id="${this.videoInputId}"
                            data-audio-input-id="${this.audioInputId}"
                            data-register-case-solution-button-id="${this.registerCaseSolutionButtonId}"
                            data-api-url-case-solution-post="${this.apiUrlCaseSolutionPost}"
                        ></case-solution-form>
                    </div>
                </div>
            </div>
            <div class="modal-footer flex-wrap bg-white">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            </div>
        </div>
    </div>
</div>
<view-report-readonly-offcanvas id="${this.viewReportReadonlyOffcanvasId}"
    data-report-id-span-id="${this.reportIdSpanId}"
    data-created-at-text-id="${this.createdAtTextId}"
    data-risk-types-container-id="${this.riskTypesContainerId}"
    data-description-text-id="${this.descriptionTextId}"
    data-advanced-info-accordion-id="${this.advancedInfoAccordionId}"
    data-advanced-info-collapse-id="${this.advancedInfoCollapseId}"
    data-user-location-paragraph-id="${this.userLocationParagraphId}"
    data-reportant-user-agent-paragraph-id="${this.reportantUserAgentParagraphId}"
    data-evidences-container-id="${this.reportEvidencesContainerId}"
    data-api-url-report-evidences-get="${this.apiUrlReportEvidencesGet}"
></view-report-readonly-offcanvas>
        `;

        /**
         * Evento que se ejecuta cuando se solicita un cambio de caso, se agrega el caso actual al historial de casos vistos
         * y se muestra el nuevo caso en la ventana modal. (Esto funciona en la pestaña de relaciones
         * ya que se permite navegar entre los casos relacionados, de forma que se pueda ver
         * todo el árbol genealógico de un solo caso).
         */
        this.addEventListener("request-case-change", async (event) => {

            const caseId = event.detail.caseId;

            this.caseHistory.push(this.case.getCaseId());

            this.showLoadingState();

            await this.unlockCase();
            await this.setModalInformation(caseId);

            this.updateBackButtonVisibility();
        });

        /**
         * Evento que se ejecuta cuando un caso es asignado al analista, se actualiza la información del caso en la ventana modal.
         */
        document.addEventListener("case-assigned-to-me", async (event) => {
            const caseId = event.detail.caseId;
            await this.setModalInformation(caseId);
        });

        /**
         * Evento que se ejecuta cuando se registra una solución para un caso, se actualiza la información del caso en la ventana modal.
         */
        document.addEventListener("case-solution-registered", async (event) => {
            const caseId = event.detail.caseId;
            await this.setModalInformation(caseId);
        });

        /**
         * Evento que se ejecuta cuando se hace clic en el botón de retroceder, se muestra el caso anterior en la ventana modal.
         */
        const backButton = this.querySelector(`#${this.modalId}-back-button`);
        backButton.addEventListener("click", async () => {
            if (this.caseHistory.length > 0) {
                const previousCaseId = this.caseHistory.pop();
                this.showLoadingState();
                await this.unlockCase();
                await this.setModalInformation(previousCaseId);
                this.updateBackButtonVisibility();
            }
        });

        /**
         * Evento que se ejecuta cuando se cierra la ventana modal, se limpia el historial de casos vistos y se elimina la ventana modal.
         * Se verifica que no se esté ocultando la ventana modal por la acción de ir a la ventana modal de desvincular un reporte del caso.
         */
        const modalElement = this.querySelector(`#${this.modalId}`);
        modalElement.addEventListener("hidden.bs.modal", async () => {

            const isDetachingReport = this.isDetachingReport;

            if (!isDetachingReport) {

                this.caseHistory = [];
                await this.unlockCase();
                this.updateBackButtonVisibility();
                this.remove();
            }
        });
    }

    /**
     * Actualiza la visibilidad del botón de retroceder.
     * Si el historial de casos vistos tiene más de 0 elementos, se muestra el botón de retroceder.
     * Si el historial de casos vistos tiene 0 elementos, se oculta el botón de retroceder.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @date 2026/04/07
     */
    updateBackButtonVisibility() {
        const backButton = this.querySelector(`#${this.modalId}-back-button`);
        if (backButton) {
            if (this.caseHistory.length > 0) {
                backButton.classList.remove('d-none');
            } else {
                backButton.classList.add('d-none');
            }
        }
    }

    /**
     * Muestra un estado de carga en el header de la modal, haciendo alución a que se está cargando
     * la información del caso (se está "navegando" a un nuevo caso).
     * También se agrega una clase al body de la modal para que de a entender que se está cargando la información del caso.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @date 2026/04/07
     */
    showLoadingState() {
        const modalTitle = this.querySelector(`#${this.modalTitleId}`);
        const modalBody = this.querySelector('.modal-body');
        if (modalTitle) {
            modalTitle.innerHTML = `<div class="spinner-border spinner-border-sm text-primary me-2" role="status"></div><span class="text-secondary fs-5">Cargando caso...</span>`;
        }
        if (modalBody) {
            modalBody.classList.add("loading");
        }
    }

    /**
     * Método que oculta el estado de carga en el header de la modal.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/07
     * @date 2026/04/07
     */
    hideLoadingState() {
        const modalBody = this.querySelector('.modal-body');
        if (modalBody) {
            modalBody.classList.remove("loading");
        }
    }

    /**
     * Método que se encarga de establecer la información del caso y guardarla en un objeto CaseDetail para su posterior uso.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {string} apiURL URL de la API para obtener la información del caso.
     */
    async setCaseInformation(apiURL) {

        try {
            const response = await fetch(apiURL);

            if (!response.ok) {
                throw new Error(`Error al obtener la información del caso: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {

                throw new Error(`Error al obtener la información del caso: ${responseData.message}`);
            }

            const caseData = responseData.data;

            this.case = new CaseDetail();
            this.case.setCaseId(caseData.caseId);
            this.case.setCreatedAt(convertUTCToHondurasTime(caseData.createdAt));
            this.case.setCreatedBy(caseData.createdBy);
            this.case.setTitle(caseData.title);
            this.case.setDescription(caseData.description);
            this.case.setUrgencyLevel(caseData.urgencyLevel);
            this.case.setRiskType(caseData.riskType);
            this.case.setAssignedTo(caseData.assignedTo);
            this.case.setIsAssignedToMe(caseData.isAssignedToMe);
            this.case.setCaseState(caseData.caseState);
            this.case.setLockedByUserName(caseData.lockedBy);
            this.case.setLockedAt(convertUTCToHondurasTime(caseData.lockedAt));
            this.case.setAssociatedReports(caseData.associatedReports);
            this.case.setRelatedCases(caseData.relatedCases);
            this.case.setCaseNotes(caseData.caseNotes);
            this.case.setSolution(caseData.solution);

        } catch (error) {

            console.error(error);
        }
    }

    /**
     * Método que se encarga de establecer y distribuir en las pestañas el contenido del caso, correspondiente a cada una.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     * @param {string} caseId Id del caso del cual se establecerá la información.
     */
    async setModalInformation(caseId) {

        const apiURL = new URL(`${window.location.origin}${this.apiUrlCaseDetailGet}`);
        apiURL.searchParams.append("idCase", caseId);

        await this.setCaseInformation(apiURL);

        //Obtener los elementos a ser llenados dinámicamente
        const modalTitle = this.querySelector(`#${this.modalTitleId}`);
        const caseInReviewAlert = this.querySelector(`#${this.caseInReviewAlertId}`);
        const caseUrgencyBadge = this.querySelector(`#${this.caseUrgencyBadgeId}`);
        const caseRiskTypeBadge = this.querySelector(`#${this.caseRiskTypeBadgeId}`);
        const caseStateBadge = this.querySelector(`#${this.caseStateBadgeId}`);

        //Reiniciar los elementos del header de la modal
        modalTitle.textContent = "";
        caseInReviewAlert.classList.add("d-none");
        caseUrgencyBadge.textContent = "";
        caseUrgencyBadge.className = "badge";
        caseRiskTypeBadge.textContent = "";
        caseRiskTypeBadge.className = "badge";
        caseStateBadge.textContent = "";
        caseStateBadge.className = "badge";

        const caseGeneralInfoTabContent = this.querySelector(`#${this.caseGeneralInfoTabContentId}`);
        const caseReportsTabContent = this.querySelector(`#${this.caseReportsTabContentId}`);
        const caseRelationsTabContent = this.querySelector(`#${this.caseRelationsTabContentId}`);
        const caseNotesTabContent = this.querySelector(`#${this.caseNotesTabContentId}`);
        const caseSolutionTabContent = this.querySelector(`#${this.caseSolutionTabContentId}`);

        //Reiniciar el contenido de las pestañas
        caseGeneralInfoTabContent.reset();
        caseReportsTabContent.reset();
        caseRelationsTabContent.reset();
        caseNotesTabContent.reset();
        caseSolutionTabContent.reset();

        const caseGeneralInfoTab = this.querySelector("#general-tab");
        const tabInstance = bootstrap.Tab.getOrCreateInstance(caseGeneralInfoTab);
        tabInstance.show();

        modalTitle.innerHTML = `Caso #${this.case.getCaseId()} - ${this.case.getTitle()}`;

        caseUrgencyBadge.textContent = `Nivel de urgencia: ${this.case.getUrgencyLevel()}`;
        caseUrgencyBadge.className = getUrgencyLevelIcon(this.case.getUrgencyLevel());

        caseRiskTypeBadge.textContent = `Tipo de riesgo: ${this.case.getRiskType()}`;
        caseRiskTypeBadge.classList.add(getRiskTypeBadge(this.case.getRiskType()));
        
        caseStateBadge.textContent = `Estado del caso: ${this.case.getCaseState()}`;
        caseStateBadge.classList.add(getCaseStateBadge(this.case.getCaseState()));

        let isCaseLocked = false;
        //Obtener información de bloqueo del caso
        const lockedByUserName = this.case.getLockedByUserName();
        const lockedAt = this.case.getLockedAt();

        if (lockedByUserName !== null && lockedAt !== null) {
            isCaseLocked = true;
        }

        if (isCaseLocked) {
            caseInReviewAlert.classList.remove("d-none");
            caseInReviewAlert.innerHTML = `
<div class="alert alert-info" role="alert">
    <h4 class="alert-heading">Caso en revisión</h4>
    <p class="mb-0">Este caso está siendo revisado por el usuario <strong>${lockedByUserName}</strong> desde ${lockedAt}.</p>
</div>
            `;
        }

        //Obtener información general del caso para mostrarla en la pestaña de información general
        const caseGeneralInfoData = {
            caseId: this.case.getCaseId(),
            caseDescription: this.case.getDescription(),
            createdAt: this.case.getCreatedAt(),
            createdBy: this.case.getCreatedBy(),
            assignedTo: this.case.getAssignedTo(),
            isAssignedToMe: this.case.getIsAssignedToMe()
        }
        caseGeneralInfoTabContent.setContent(caseGeneralInfoData, isCaseLocked);

        //Obtener información de los reportes del caso para mostrarla en la pestaña de reportes
        const caseReportsData = {
            caseId: this.case.getCaseId(),
            caseState: this.case.getCaseState(),
            caseReports: this.case.getAssociatedReports()
        }
        caseReportsTabContent.setContent(caseReportsData, this);

        //Obtener información de las relaciones del caso para mostrarla en la pestaña de relaciones
        const caseRelationsData = {
            caseRelations: this.case.getRelatedCases()
        }
        caseRelationsTabContent.setContent(caseRelationsData);

        //Obtener información de las notas del caso para mostrarla en la pestaña de notas
        const caseNotesData = {
            caseId: this.case.getCaseId(),
            caseNotes: this.case.getCaseNotes()
        }
        caseNotesTabContent.setContent(caseNotesData, isCaseLocked);

        //Obtener información de la solución del caso para mostrarla en la pestaña de solución
        const caseSolutionData = {
            caseId: this.case.getCaseId(),
            solution: this.case.getSolution(),
            isAssignedToMe: this.case.getIsAssignedToMe()
        }
        caseSolutionTabContent.setContent(caseSolutionData, isCaseLocked);

        this.hideLoadingState();
    }

    /**
     * Método que se encarga de hacer una petición con el objetivo de desbloquear el caso, es decir, liberar el caso para que otro analista pueda revisarlo
     * pudiendo realizar acciones con él.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/04/07
     * @date 2026/04/08
     */
    async unlockCase() {
        
        try {
            const response = await fetch(
                `${this.apiUrlUnlockCasePost}${this.case.getCaseId()}`,
                {
                    method: "POST"
                }
            );

            if (!response.ok) {
                throw new Error(`Error al desbloquear el caso: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al desbloquear el caso: ${responseData.message}`);
            }
        } catch (error) {
            console.error(error);
        }
    }
}

/**
 * Función que registra el componente customizado en el DOM.
 */
const registerViewCaseModal = () => {
    customElements.define("view-case-modal", ViewCaseModal);
}

export { registerViewCaseModal };