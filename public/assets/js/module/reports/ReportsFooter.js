/**
 * Clase que representa al pie de página de la vista de lista de los reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 3.0
 * @since 2026/03/17
 * @date 2026/03/21
 */
class ReportsFooter extends HTMLElement {

    constructor() {
        super();
        this.paginationUlId = null;
        this.prevAnchorId = null;
        this.nextAnchorId = null;
        this.numberOfPages = null;
        this.currentPage = null;
    }

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.paginationUlId = this.getAttribute("data-pagination-ul-id");
        this.prevAnchorId = this.getAttribute("data-prev-anchor-id");
        this.nextAnchorId = this.getAttribute("data-next-anchor-id");
        this.numberOfPages = this.getAttribute("data-number-of-pages");

        this.innerHTML = `
<div class="reports-footer">
    <custom-pagination
        data-pagination-ul-id="${this.paginationUlId}"
        data-prev-anchor-id="${this.prevAnchorId}"
        data-next-anchor-id="${this.nextAnchorId}"
        data-number-of-pages="${this.numberOfPages}"
    ></custom-pagination>
</div>`;
        //Se dispara un evento para indicar que el pie de página ha sido renderizado
        document.dispatchEvent(new CustomEvent("reports-footer-rendered", { bubbles: true, composed: true }));
    }
}

/**
 * Método que registra el componente ReportsFooter en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/17
 * @date 2026/03/17
 */
const registerReportsFooter = () => {

    customElements.define("reports-footer", ReportsFooter);
}

export { registerReportsFooter };