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
    <nav aria-label="Paginación de reportes">
        <ul id="${this.paginationUlId}" class="pagination pagination-reports mb-0 justify-content-center">
            ${this.renderPagination(this.numberOfPages)}
        </ul>
    </nav>
</div>
        `;

        document.dispatchEvent(new CustomEvent("reports-footer-rendered", { bubbles: true, composed: true }));
    }

    /**
     * Método que obtiene la página actual.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/21
     * @date 2026/03/21
     * @returns {number} Página actual de la paginación.
     */
    getCurrentPage() {
        return this.currentPage;
    }

    /**
     * Método que renderiza la paginación.
     * @author jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/03/17
     * @date 2026/03/21
     * @param {number} numberOfPages Número de páginas.
     * @returns {string} HTML en string con los elementos de cada página.
     */
    renderPagination(numberOfPages) {

        if (numberOfPages === 0) {
            this.currentPage = 0;
            return "";
        }
        this.currentPage = 1;

        let pagination = "";

        pagination = `
<li id="${this.prevAnchorId}" class="page-item${numberOfPages === 1 ? " disabled" : ""}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-left"></i> Anterior</a></li>
        `;

        //Si las páginas son muchas, se muestra solo un rango de páginas
        if (numberOfPages > 10) {
            for (let i = 1; i <= 10; i++) {
                pagination += `
<li class="page-item${i === 1 ? " active" : ""}"><a class="page-link" href="javascript:void(0);">${i}</a></li>
                `;
            }
            pagination += `
<li class="page-item"><a class="page-link" href="javascript:void(0);">...</a></li>
            `;
            for (let i = numberOfPages - 9; i <= numberOfPages; i++) {
                pagination += `
<li class="page-item${i === numberOfPages ? " active" : ""}"><a class="page-link" href="javascript:void(0);">${i}</a></li>
                `;
            }
        } else {
            //Si las páginas son pocas, se muestra todas las páginas
            for (let i = 1; i <= numberOfPages; i++) {
                pagination += `
<li class="page-item${i === 1 ? " active" : ""}"><a class="page-link" href="javascript:void(0);">${i}</a></li>
                `;
            }
        }

        pagination += `<li id="${this.nextAnchorId}" class="page-item${numberOfPages === 1 ? " disabled" : ""}"><a class="page-link" href="javascript:void(0);">Siguiente <i class="bi bi-chevron-right"></i></a></li>`;
        return pagination;
    }

    /**
     * Método que actualiza el número de páginas.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/21
     * @date 2026/03/21
     * @param {number} numberOfPages Número de páginas.
     */
    updatePagination(numberOfPages) {

        this.numberOfPages = numberOfPages;

        const paginationUl = this.querySelector(`#${this.paginationUlId}`);
        paginationUl.innerHTML = this.renderPagination(this.numberOfPages);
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