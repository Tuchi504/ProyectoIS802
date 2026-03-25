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
        this.evidences = [];
    }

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

    getEvidences() {
        return this.evidences;
    }
}

export default Report;