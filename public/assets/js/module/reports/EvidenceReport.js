class EvidenceReport {

    constructor() {
        this.id = null;
        this.url = null;
        this.mimeType = null;
        this.state = null;
        this.latitude = null;
        this.longitude = null;
    }

    setId(id) {
        this.id = id;
    }

    setUrl(url) {
        this.url = url;
    }

    setMimeType(mimeType) {
        this.mimeType = mimeType;
    }

    setState(state) {
        this.state = state;
    }

    setLatitude(latitude) {
        this.latitude = latitude;
    }

    setLongitude(longitude) {
        this.longitude = longitude;
    }

    getId() {
        return this.id;
    }

    getUrl() {
        return this.url;
    }

    getMimeType() {
        return this.mimeType;
    }

    getState() {
        return this.state;
    }

    getLatitude() {
        return this.latitude;
    }

    getLongitude() {
        return this.longitude;
    }
}