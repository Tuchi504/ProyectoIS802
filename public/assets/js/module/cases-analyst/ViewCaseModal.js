import { convertUTCToHondurasTime } from "../utils/time-helper.js";
import CaseDetail from "./CaseDetail.js";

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
        this.apiUrlCaseDetail = null;
    }

    connectedCallback() {
        this.modalId = this.getAttribute("data-modal-id");
        this.modalTitleId = this.getAttribute("data-modal-title-id");
        this.caseInReviewAlertId = this.getAttribute("data-case-in-review-alert-id");
        this.caseUrgencyBadgeId = this.getAttribute("data-case-urgency-badge-id");
        this.caseRiskTypeBadgeId = this.getAttribute("data-case-risk-type-badge-id");
        this.caseStateBadgeId = this.getAttribute("data-case-state-badge-id");
        this.viewReportReadonlyOffcanvasId = this.getAttribute("data-view-report-readonly-offcanvas-id");

        //IDs para la pestaña de información general del caso
        this.caseGeneralInfoTabContentId = this.getAttribute("data-case-general-info-tab-content-id");
        this.caseDescriptionTextId = this.getAttribute("data-case-description-text-id");
        this.caseCreatedAtTextId = this.getAttribute("data-case-created-at-text-id");
        this.caseCreatedByTextId = this.getAttribute("data-case-created-by-text-id");
        this.assignmentContainerId = this.getAttribute("data-assignment-container-id");
        this.assignMeButtonId = this.getAttribute("data-assign-me-button-id");

        //IDs para la pestaña de reportes asociados
        this.caseReportsTabContentId = this.getAttribute("data-case-reports-tab-content-id");
        this.caseReportsListContainerId = this.getAttribute("data-case-reports-list-container-id");

        //IDs para la pestaña de casos relacionados
        this.caseRelationsTabContentId = this.getAttribute("data-case-relations-tab-content-id");
        this.parentCaseContainerId = this.getAttribute("data-parent-case-container-id");
        this.childrenCasesContainerId = this.getAttribute("data-children-cases-container-id");

        //IDs para la pestaña de notas
        this.caseNotesTabContentId = this.getAttribute("data-case-notes-tab-content-id");
        this.caseNotesContainerId = this.getAttribute("data-case-notes-container-id");
        this.caseNotesAlertId = this.getAttribute("data-case-notes-alert-id");
        this.newCaseNoteTextareaId = this.getAttribute("data-new-case-note-textarea-id");
        this.submitNoteButtonId = this.getAttribute("data-submit-note-button-id");

        //IDs para la pestaña de solución del caso
        this.caseSolutionTabContentId = this.getAttribute("data-case-solution-tab-content-id");
        this.solutionSuccessViewContainerId = this.getAttribute("data-solution-success-view-container-id");
        this.caseSolutionDateSpanId = this.getAttribute("data-case-solution-date-span-id");
        this.caseSolutionUserSpanId = this.getAttribute("data-case-solution-user-span-id");
        this.solutionDescriptionTextId = this.getAttribute("data-solution-description-text-id");
        this.solutionEvidencesCountSpanId = this.getAttribute("data-solution-evidences-count-span-id");
        this.solutionEvidencesContainerId = this.getAttribute("data-solution-evidences-container-id");
        this.solutionAlertId = this.getAttribute("data-solution-alert-id");
        this.solutionFormViewId = this.getAttribute("data-solution-form-view-id");
        this.solutionDescriptionTextareaId = this.getAttribute("data-solution-description-textarea-id");
        this.uploadedSolutionEvidencesContainerId = this.getAttribute("data-uploaded-solution-evidences-container-id");
        this.fileInputId = this.getAttribute("data-file-input-id");
        this.imageInputId = this.getAttribute("data-image-input-id");
        this.videoInputId = this.getAttribute("data-video-input-id");
        this.audioInputId = this.getAttribute("data-audio-input-id");
        this.registerCaseSolutionButtonId = this.getAttribute("data-register-case-solution-button-id");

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
                    <div class="d-flex justify-content-between align-items-center w-100 mb-2">
                        <h4 class="modal-title mb-0 d-flex align-items-center gap-2 text-dark" id="${this.modalTitleId}"></h4>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="col-12 mb-3 d-none" id="${this.caseInReviewAlertId}">
                    </div>
                    <div class="d-flex flex-wrap gap-2">
                        <span id="${this.caseUrgencyBadgeId}" class="badge"></span>
                        <span id="${this.caseRiskTypeBadgeId}" class="badge"></span>
                        <span id="${this.caseStateBadgeId}" class="badge"></span>
                    </div>
                </div>
            </div>
            <div class="modal-body p-0 bg-white">
                <ul class="nav nav-tabs nav-justified px-0 pt-0 bg-light sticky-top shadow-sm border-bottom-0" id="caseModalTabs" role="tablist">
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
                <div class="tab-content" id="caseModalTabsContent">
                    <div class="tab-pane fade show active p-4" id="general-tab-pane" role="tabpanel" aria-labelledby="general-tab" tabindex="0">
                        <case-general-info id="${this.caseGeneralInfoTabContentId}"
                            data-case-description-text-id="${this.caseDescriptionTextId}"
                            data-case-created-at-text-id="${this.caseCreatedAtTextId}"
                            data-case-created-by-text-id="${this.caseCreatedByTextId}"
                            data-assignment-container-id="${this.assignmentContainerId}"
                            data-assign-me-button-id="${this.assignMeButtonId}"
                        ></case-general-info>
                    </div>
                    <div class="tab-pane fade p-4" id="reports-tab-pane" role="tabpanel" aria-labelledby="reports-tab" tabindex="0">
                        <case-reports-tab id="${this.caseReportsTabContentId}"
                            data-case-reports-list-container-id="${this.caseReportsListContainerId}"
                        ></case-reports-tab>
                    </div>
                    <div class="tab-pane fade p-4" id="relations-tab-pane" role="tabpanel" aria-labelledby="relations-tab" tabindex="0">
                        <case-relations-tab id="${this.caseRelationsTabContentId}"
                            data-parent-case-container-id="${this.parentCaseContainerId}"
                            data-children-cases-container-id="${this.childrenCasesContainerId}"
                        ></case-relations-tab>
                    </div>
                    <div class="tab-pane fade p-4" id="notes-tab-pane" role="tabpanel" aria-labelledby="notes-tab" tabindex="0">
                        <case-notes id="${this.caseNotesTabContentId}"
                            data-case-notes-container-id="${this.caseNotesContainerId}"
                            data-case-notes-alert-id="${this.caseNotesAlertId}"
                            data-new-case-note-textarea-id="${this.newCaseNoteTextareaId}"
                            data-submit-note-button-id="${this.submitNoteButtonId}"
                        ></case-notes>
                    </div>
                    <div class="tab-pane fade p-4 bg-light" id="solution-tab-pane" role="tabpanel" aria-labelledby="solution-tab" tabindex="0">
                        <case-solution-form id="${this.caseSolutionTabContentId}"
                            data-solution-success-view-container-id="${this.solutionSuccessViewContainerId}"
                            data-case-solution-date-span-id="${this.caseSolutionDateSpanId}"
                            data-case-solution-user-span-id="${this.caseSolutionUserSpanId}"
                            data-solution-description-text-id="${this.solutionDescriptionTextId}"
                            data-solution-evidences-count-span-id="${this.solutionEvidencesCountSpanId}"
                            data-solution-evidences-container-id="${this.solutionEvidencesContainerId}"
                            data-solution-alert-id="${this.solutionAlertId}"
                            data-solution-form-view="${this.solutionFormViewId}"
                            data-solution-description-textarea-id="${this.solutionDescriptionTextareaId}"
                            data-uploaded-solution-evidences-container-id="${this.uploadedSolutionEvidencesContainerId}"
                            data-file-input-id="${this.fileInputId}"
                            data-image-input-id="${this.imageInputId}"
                            data-video-input-id="${this.videoInputId}"
                            data-audio-input-id="${this.audioInputId}"
                            data-register-case-solution-button-id="${this.registerCaseSolutionButtonId}"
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
    data-off-canvas-id="${this.offcavasId}"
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
    }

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

            console.log(caseData);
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
            this.case.setLockedByUserId(caseData.lockedByUserId);
            this.case.setLockedByUserName(caseData.lockedByUserName);
            this.case.setLockedAt(convertUTCToHondurasTime(caseData.lockedAt));
            this.case.setAssociatedReports(caseData.associatedReports);
            this.case.setRelatedCases(caseData.relatedCases);
            this.case.setCaseNotes(caseData.caseNotes);
            this.case.setSolution(caseData.solution);

            json_de_prueba = {
                status: true,
                data: {
                    caseId: 1,
                    createdAt: "2026-04-06T20:51:04.000Z",
                    createdBy: "Juan Perez",
                    title: "Caso de prueba",
                    description: "Descripción de prueba",
                    urgencyLevel: "Alta",
                    riskType: "Riesgo de prueba",
                    assignedTo: "Juan Perez",
                    caseState: "Abierto",
                    lockedByUserId: 8,
                    lockedByUserName: "Juan Perez",
                    lockedAt: "2026-04-06T20:51:04.000Z",
                    associatedReports: [
                        {
                            reportId: 1,
                            createdAt: "2026-04-06T20:51:04.000Z",
                            description: "Descripción del reporte, null si no hay",
                            risksTypes: [
                                "Nombre del riesgo 1",
                                "Nombre del riesgo 2",
                                "Nombre del riesgo 3"
                            ]
                        },
                        {
                            reportId: 2,
                            createdAt: "2026-04-06T20:51:04.000Z",
                            description: "Descripción del reporte, null si no hay",
                            risksTypes: [
                                "Nombre del riesgo 1",
                                "Nombre del riesgo 2",
                                "Nombre del riesgo 3"
                            ]
                        }
                    ],
                    relatedCases: [
                        {
                            caseId: 3,
                            title: "Título del caso 3",
                            relationType: "Reincidencia o consecuencia (nombre del tipo de relación)",
                            createdAt: "2026-04-06T20:51:04.000Z"
                        },
                        {
                            caseId: 4,
                            title: "Título del caso 4",
                            relationType: "Reincidencia o consecuencia (nombre del tipo de relación)",
                            createdAt: "2026-04-06T20:51:04.000Z"
                        }
                    ],
                    caseNotes: [
                        {
                            userId: 4,
                            content: "Contenido de la nota",
                            createdAt: "2026-04-06T20:51:04.000Z"
                        },
                        {
                            userId: 5,
                            content: "Contenido de la nota",
                            createdAt: "2026-04-06T20:51:04.000Z"
                        },
                        {
                            userId: 6,
                            content: "Contenido de la nota",
                            createdAt: "2026-04-06T20:51:04.000Z"
                        }
                    ],
                    solution: {
                        userName: "Primero nombre y primer apellido del man que solucionó el caso",
                        createdAt: "2026-04-06T20:51:04.000Z",
                        description: "Descripción de la solución (es obligatoria va?)",
                        evidences: [
                            {
                                evidenceId: 1,
                                url: "https://example.com/evidence1",
                                mimeType: "image/jpeg...",
                                latitude: 14.111111,
                                longitude: -87.222222
                            },
                            {
                                evidenceId: 2,
                                url: "https://example.com/evidence2",
                                mimeType: "video/mp4...",
                                latitude: 14.111111,
                                longitude: -87.222222
                            }
                        ]
                    }
                }
            };

            console.log(json_de_prueba);

        } catch (error) {

            console.error(error);
        }
    }

    async setModalInformation(caseRow) {

        this.caseRow = caseRow;

        // const apiURL = new URL(`${window.location.origin}${this.apiUrlCaseDetail}`);
        // apiURL.searchParams.append("caseId", caseRow.caseId);

        // await this.setCaseInformation(apiURL);

        //Obtener los elementos a ser llenados dinámicamente
        const modalTitle = this.querySelector(`#${this.modalTitleId}`);
        const caseInReviewAlert = this.querySelector(`#${this.caseInReviewAlertId}`);
        const caseUrgencyBadge = this.querySelector(`#${this.caseUrgencyBadgeId}`);
        const caseRiskTypeBadge = this.querySelector(`#${this.caseRiskTypeBadgeId}`);
        const caseStateBadge = this.querySelector(`#${this.caseStateBadgeId}`);

        const caseGeneralInfoTabContent = this.querySelector(`#${this.caseGeneralInfoTabContentId}`);
        const caseReportsTabContent = this.querySelector(`#${this.caseReportsTabContentId}`);
        const caseRelationsTabContent = this.querySelector(`#${this.caseRelationsTabContentId}`);
        const caseNotesTabContent = this.querySelector(`#${this.caseNotesTabContentId}`);
        const caseSolutionTabContent = this.querySelector(`#${this.caseSolutionTabContentId}`);

        modalTitle.innerHTML = `Caso #${this.case.getCaseId()} - ${this.case.getTitle()}`;

        caseUrgencyBadge.textContent = this.case.getUrgencyLevel();
        caseUrgencyBadge.classList.add(this.caseRow.getUrgencyLevelIcon(this.case.getUrgencyLevel()));

        caseRiskTypeBadge.textContent = this.case.getRiskType();
        caseRiskTypeBadge.classList.add(this.caseRow.getRiskTypeBadge(this.case.getRiskType()));
        
        caseStateBadge.textContent = this.case.getCaseState();
        caseStateBadge.classList.add(this.caseRow.getCaseStateBadge(this.case.getCaseState()));

        let isCaseLocked = false;
        //Obtener información de bloqueo del caso
        const lockedByUserId = this.case.getLockedByUserId();
        const lockedByUserName = this.case.getLockedByUserName();
        const lockedAt = this.case.getLockedAt();

        if (lockedByUserId !== null && lockedByUserName !== null && lockedAt !== null) {
            isCaseLocked = true;
        }

        if (isCaseLocked) {
            caseInReviewAlert.classList.remove("d-none");
            caseInReviewAlert.innerHTML = `
<div class="alert alert-info" role="alert">
    <h4 class="alert-heading">Caso en revisión</h4>
    <p class="mb-0">Este caso está siendo revisado por el usuario <strong>#${lockedByUserId} ${lockedByUserName}</strong> desde ${convertUTCToHondurasTime(lockedAt)}.</p>
</div>
            `;
        }

        //Obtener información general del caso para mostrarla en la pestaña de información general
        const caseGeneralInfoData = {
            caseDescription: this.case.getDescription(),
            createdAt: this.case.getCreatedAt(),
            createdBy: this.case.getCreatedBy(),
            assignedTo: this.case.getAssignedTo(),
            isAssignedToMe: this.case.getIsAssignedToMe()
        }
        caseGeneralInfoTabContent.setContent(caseGeneralInfoData, isCaseLocked);

        //Obtener información de los reportes del caso para mostrarla en la pestaña de reportes
        const caseReportsData = {
            caseReports: this.case.getCaseReports()
        }
        caseReportsTabContent.setContent(caseReportsData);

        //Obtener información de las relaciones del caso para mostrarla en la pestaña de relaciones
        const caseRelationsData = {
            caseRelations: this.case.getCaseRelations()
        }
        caseRelationsTabContent.setContent(caseRelationsData);

        //Obtener información de las notas del caso para mostrarla en la pestaña de notas
        const caseNotesData = {
            caseNotes: this.case.getCaseNotes()
        }
        caseNotesTabContent.setContent(caseNotesData, isCaseLocked);

        //Obtener información de la solución del caso para mostrarla en la pestaña de solución
        const caseSolutionData = {
            caseSolution: this.case.getSolution(),
            isAssignedToMe: this.case.getIsAssignedToMe()
        }
        caseSolutionTabContent.setContent(caseSolutionData, isCaseLocked);
    }
}

const registerViewCaseModal = () => {
    customElements.define("view-case-modal", ViewCaseModal);
}

export { registerViewCaseModal };