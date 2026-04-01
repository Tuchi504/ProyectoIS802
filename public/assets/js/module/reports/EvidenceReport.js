/**
 * Clase que representa una evidencia de un reporte de riesgo ocupacional (elemento customizado)
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/23
 * @date 2026/03/24
 */
class EvidenceReport extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM
     */
    connectedCallback() {
        this.id = this.getAttribute("data-evidence-id");
        this.url = this.getAttribute("data-evidence-url");
        this.mimeType = this.getAttribute("data-evidence-mime-type");
        this.state = this.getAttribute("data-evidence-state");
        this.latitude = this.getAttribute("data-evidence-latitude");
        this.longitude = this.getAttribute("data-evidence-longitude");
        this.discardEvidenceButtonId = this.getAttribute("data-discard-evidence-button-id");
        this.discardEvidenceIsLocked = this.getAttribute("data-discard-evidence-is-locked");

        //Establecer el elemento multimedia de la evidencia
        this.setMediaElement();
        //Establecer el badge de estado de la evidencia
        this.setStateBadge();

        //Establecer el botón de ubicación en el mapa que permite ir a la ubicación donde se tomó o se subió la evidencia
        let locationButtonHTML = "";
        if (this.latitude && this.latitude !== "null" && this.longitude && this.longitude !== "null") {
            locationButtonHTML = `<a href="https://maps.google.com/?q=${this.latitude},${this.longitude}" target="_blank" class="btn btn-sm btn-outline-primary" title="Ver ubicación en mapa"><i class="bi bi-geo-alt"></i> Mapa</a>`;
        }

        this.outerHTML = `
<div class="col-12 col-sm-6 col-md-6 col-lg-4">
    <div class="card h-100 border rounded shadow-sm overflow-hidden d-flex flex-column">
        <div class="evidence-card-media position-relative">
            ${this.mediaElement.outerHTML}
        </div>
        <div class="card-footer bg-white border-top p-2 d-flex justify-content-between align-items-center flex-wrap gap-1">
            <div>${this.stateBadge.outerHTML}</div>
            <div class="d-flex gap-1">
                ${locationButtonHTML}
                ${this.discardEvidenceIsLocked === "true" ? "" : `<button id="${this.discardEvidenceButtonId}" type="button" class="btn btn-sm btn-outline-danger evidence-discard-btn">Descartar</button>`}
            </div>
        </div>
    </div>
</div>
        `;
    }

    /**
     * Método que establece el elemento multimedia de la evidencia
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/23
     * @date 2026/03/24
     */
    setMediaElement() {
        if (this.mimeType.startsWith("image/")) {
            this.mediaElement = document.createElement("a");
            this.mediaElement.href = this.url;
            this.mediaElement.target = "_blank";
            this.mediaElement.classList.add("image-evidence", "d-block", "w-100", "h-100");
            this.mediaElement.innerHTML = `
                <img src="${this.url}" alt="Evidencia #${this.id}" loading="lazy">
            `;
        } else if (this.mimeType.startsWith("video/")) {
            this.mediaElement = document.createElement("video");
            this.mediaElement.src = this.url;
            this.mediaElement.controls = true;
            this.mediaElement.classList.add("video-evidence", "w-100", "h-100", "rounded-0");
        } else if (this.mimeType.startsWith("audio/")) {
            this.mediaElement = document.createElement("audio");
            this.mediaElement.src = this.url;
            this.mediaElement.controls = true;
            this.mediaElement.classList.add("audio-evidence", "w-100");
        } else {
            //Es un documento
            this.mediaElement = document.createElement("div");
            this.mediaElement.classList.add("text-center", "w-100", "p-3");
            this.mediaElement.innerHTML = `
                <div class="file-evidence fw-bold text-secondary mb-2"><i class="bi bi-file-earmark"></i></div>
                <a href="${this.url}" target="_blank" class="btn btn-sm btn-outline-primary stretched-link w-100 text-truncate">Ver Archivo</a>
            `;
        }
    }

    /**
     * Método que establece el badge de estado de la evidencia
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/23
     * @date 2026/03/23
     */
    setStateBadge() {

        if (this.state === "Válida") {
            this.stateBadge = document.createElement("span");
            this.stateBadge.classList.add("badge", "bg-success");
            this.stateBadge.textContent = this.state;
        } else if (this.state === "En espera") {
            this.stateBadge = document.createElement("span");
            this.stateBadge.classList.add("badge", "bg-warning");
            this.stateBadge.textContent = this.state;
        } else if (this.state === "Descartada") {
            this.stateBadge = document.createElement("span");
            this.stateBadge.classList.add("badge", "bg-danger");
            this.stateBadge.textContent = this.state;
        } else if (this.state === "Eliminada por reportante") {
            this.stateBadge = document.createElement("span");
            this.stateBadge.classList.add("badge", "bg-secondary");
            this.stateBadge.textContent = this.state;
        }
    }

    //Getters y setters de los atributos de la clase (de la evidencia)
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

/**
 * Método que registra el elemento customizado EvidenceReport en el DOM
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/23
 * @date 2026/03/23
 */
const registerEvidenceReport = () => {
    
    customElements.define("evidence-report", EvidenceReport);
}

export { EvidenceReport, registerEvidenceReport };