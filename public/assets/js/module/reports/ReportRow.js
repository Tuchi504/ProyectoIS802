/**
 * Clase que representa a un componente de fila de reporte anónimo.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/16
 * @date 2026/03/17
 */
class ReportRow extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        const reportId = this.getAttribute("data-report-id");
        const reportDate = this.getAttribute("data-report-date");
        const riskType = this.getAttribute("data-report-risk-type");
        const evidenceCount = this.getAttribute("data-report-evidence-count");
        const reportState = this.getAttribute("data-report-state");

        this.outerHTML = `
<div class="report-row">
    <div class="report-cell report-id">
        <i class="bi bi-hash text-primary"></i>
        <span>${reportId}</span>
    </div>
    <div class="report-cell report-date">
        <i class="bi bi-calendar-event text-secondary"></i>
        <span>${reportDate}</span>
    </div>
    <div class="report-cell report-risk-type">
        <i class="bi bi-exclamation-triangle text-warning"></i>
        <span>${riskType}</span>
    </div>
    <div class="report-cell report-evidence">
        <i class="bi bi-paperclip text-secondary"></i>
        <span>${evidenceCount}</span>
    </div>
    <div class="report-cell report-status">
        <span class="badge badge-status ${this.getReportStateBadge(reportState)}"><i class="bi bi-circle-fill me-1"></i>${reportState}</span>
    </div>
    <div class="report-cell report-actions">
        <button class="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"><i class="bi bi-eye"></i> Ver</button>
    </div>
</div>
        `;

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