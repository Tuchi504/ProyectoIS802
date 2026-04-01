/**
 * Clase que representa al header de la vista de casos de riesgos ocupacionales.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
class CasesAnalystViewHeader extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.casesAnalystNameSpanId = this.getAttribute("data-cases-analyst-name-span-id");
        
        this.apiUrlUserInfoGet = this.getAttribute("data-api-url-user-info-get");

        this.style.display = "contents";

        this.innerHTML = `
<div class="cases-analyst-header">
    <div class="d-flex align-items-center justify-content-between mb-2">
        <div>
            <h1 class="fw-bold mb-0 page-title">Bienvenido <span id="${this.casesAnalystNameSpanId}"></span></h1>
            <span class="badge bg-primary bg-opacity-75">Analista de casos de riesgos ocupacionales</span>
        </div>
    </div>
</div>
        `;

        document.dispatchEvent(new CustomEvent("cases-analyst-view-header-rendered", { bubbles: true, composed: true }));
    }
}

/**
 * Función que registra el componente CasesAnalystViewHeader en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
const registerCasesAnalystViewHeader = () => {

    customElements.define("cases-analyst-view-header", CasesAnalystViewHeader);
}

export { registerCasesAnalystViewHeader };