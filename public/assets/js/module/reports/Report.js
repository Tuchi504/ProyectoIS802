/**
 * Clase que representa un reporte de riesgo ocupacional.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/21
 * @date 2026/03/22
 */
class Report {

    constructor() {
        this.id = null;
        this.createdDate = null;
        this.description = null;
        this.reportantUserAgent = null;
        this.latitude = null;
        this.longitude = null;
        this.riskTypes = [];
        this.reportState = null;
        this.lockedByUserId = null;
        this.lockedByUserName = null;
        this.lockedAt = null;
        this.evidences = [];
    }

    //Getters y setters de los atributos del reporte
    setId(id) {
        this.id = id;
    }

    setCreatedDate(createdDate) {
        this.createdDate = createdDate;
    }

    setDescription(description) {
        this.description = description;
    }

    setReportantUserAgent(reportantUserAgent) {
        this.reportantUserAgent = reportantUserAgent;
    }

    setLatitude(latitude) {
        this.latitude = latitude;
    }

    setLongitude(longitude) {
        this.longitude = longitude;
    }

    setRiskTypes(riskTypes) {
        this.riskTypes = riskTypes;
    }

    setReportState(reportState) {
        this.reportState = reportState;
    }

    setLockedByUserId(lockedByUserId) {
        this.lockedByUserId = lockedByUserId;
    }

    setLockedByUserName(lockedByUserName) {
        this.lockedByUserName = lockedByUserName;
    }

    setLockedAt(lockedAt) {
        this.lockedAt = lockedAt;
    }

    setEvidences(evidences) {
        this.evidences = evidences;
    }

    getReportId() {
        return this.id;
    }

    getCreatedDate() {
        return this.createdDate;
    }

    getDescription() {
        return this.description;
    }

    getReportantUserAgent() {
        return this.reportantUserAgent;
    }

    getLatitude() {
        return this.latitude;
    }

    getLongitude() {
        return this.longitude;
    }

    getRiskTypes() {
        return this.riskTypes;
    }

    getReportState() {
        return this.reportState;
    }

    getLockedByUserId() {
        return this.lockedByUserId;
    }

    getLockedByUserName() {
        return this.lockedByUserName;
    }

    getLockedAt() {
        return this.lockedAt;
    }

    getEvidences() {
        return this.evidences;
    }
}

export default Report;