/**
 * Clase que representa a un caso de riesgo ocupacional, junto con toda su información asociada.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/04/07
 * @date 2026/04/08
 */
class CaseDetail {

    constructor() {
        this.caseId = null;
        this.createdAt = null;
        this.createdBy = null;
        this.title = null;
        this.description = null;
        this.urgencyLevel = null;
        this.riskType = null;
        this.assignedTo = null;
        this.isAssignedToMe = null;
        this.caseState = null;
        this.lockedByUserName = null;
        this.lockedAt = null;
        this.associatedReports = null;
        this.relatedCases = null;
        this.caseNotes = null;
        this.solution = null;
    }

    //Getters y setters de los atributos de la clase
    setCaseId(caseId) {
        this.caseId = caseId;
    }

    setCreatedAt(createdAt) {
        this.createdAt = createdAt;
    }

    setCreatedBy(createdBy) {
        this.createdBy = createdBy;
    }

    setTitle(title) {
        this.title = title;
    }

    setDescription(description) {
        this.description = description;
    }

    setUrgencyLevel(urgencyLevel) {
        this.urgencyLevel = urgencyLevel;
    }

    setRiskType(riskType) {
        this.riskType = riskType;
    }

    setAssignedTo(assignedTo) {
        this.assignedTo = assignedTo;
    }

    setIsAssignedToMe(isAssignedToMe) {
        this.isAssignedToMe = isAssignedToMe;
    }

    setCaseState(caseState) {
        this.caseState = caseState;
    }

    setLockedByUserName(lockedByUserName) {
        this.lockedByUserName = lockedByUserName;
    }

    setLockedAt(lockedAt) {
        this.lockedAt = lockedAt;
    }

    setAssociatedReports(associatedReports) {
        this.associatedReports = associatedReports;
    }

    setRelatedCases(relatedCases) {
        this.relatedCases = relatedCases;
    }

    setCaseNotes(caseNotes) {
        this.caseNotes = caseNotes;
    }

    setSolution(solution) {
        this.solution = solution;
    }

    getCaseId() {
        return this.caseId;
    }

    getCreatedAt() {
        return this.createdAt;
    }

    getCreatedBy() {
        return this.createdBy;
    }

    getTitle() {
        return this.title;
    }

    getDescription() {
        return this.description;
    }

    getUrgencyLevel() {
        return this.urgencyLevel;
    }

    getRiskType() {
        return this.riskType;
    }

    getAssignedTo() {
        return this.assignedTo;
    }

    getIsAssignedToMe() {
        return this.isAssignedToMe;
    }

    getCaseState() {
        return this.caseState;
    }

    getLockedByUserName() {
        return this.lockedByUserName;
    }

    getLockedAt() {
        return this.lockedAt;
    }

    getAssociatedReports() {
        return this.associatedReports;
    }

    getRelatedCases() {
        return this.relatedCases;
    }

    getCaseNotes() {
        return this.caseNotes;
    }

    getSolution() {
        return this.solution;
    }
}

export default CaseDetail;