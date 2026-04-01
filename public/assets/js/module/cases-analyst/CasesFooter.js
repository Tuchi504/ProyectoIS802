/**
 * Clase que representa el pie de página de la vista de lista de los casos.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
class CasesFooter extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        this.paginationUlId = this.getAttribute("data-pagination-ul-id");
        this.prevAnchorId = this.getAttribute("data-prev-anchor-id");
        this.nextAnchorId = this.getAttribute("data-next-anchor-id");
        this.numberOfPages = this.getAttribute("data-number-of-pages");
        this.currentPage = null;

        this.style.display = "contents";

        this.innerHTML = `
<div class="cases-footer">
    <custom-pagination
        data-pagination-ul-id="${this.paginationUlId}"
        data-prev-anchor-id="${this.prevAnchorId}"
        data-next-anchor-id="${this.nextAnchorId}"
        data-number-of-pages="${this.numberOfPages}"
    ></custom-pagination>
</div>
        `;

        document.dispatchEvent(new CustomEvent("cases-footer-rendered", { bubbles: true, composed: true }));
    }
}

/**
 * Función que registra el componente CasesFooter en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/04/01
 * @date 2026/04/01
 */
const registerCasesFooter = () => {

    customElements.define("cases-footer", CasesFooter);
}

export { registerCasesFooter };