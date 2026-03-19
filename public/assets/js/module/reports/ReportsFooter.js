/**
 * Clase que representa al pie de página de la vista de lista de los reportes anónimos.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/17
 * @date 2026/03/17
 */
class ReportsFooter extends HTMLElement {

    /**
     * Método que se ejecuta cuando el componente se conecta al DOM.
     */
    connectedCallback() {

        const prevAnchorId = this.getAttribute("data-prev-anchor-id");
        const nextAnchorId = this.getAttribute("data-next-anchor-id");
        const numberOfPages = this.getAttribute("data-number-of-pages");

        this.outerHTML = `
<div class="reports-footer">
    <nav aria-label="Paginación de reportes">
        <ul class="pagination pagination-reports mb-0 justify-content-center">
            <li class="page-item"><a class="page-link" href="#"><i class="bi bi-chevron-left"></i> Anterior</a></li>
            ${this.renderPagination(numberOfPages)}
            <li class="page-item"><a class="page-link" href="#">Siguiente <i class="bi bi-chevron-right"></i></a></li>
        </ul>
    </nav>
</div>
        `;
    }

    /**
     * Método que renderiza la paginación.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/17
     * @date 2026/03/17
     * @param {number} numberOfPages Número de páginas.
     * @returns {string} HTML en string con los elementos de cada página.
     */
    renderPagination(numberOfPages) {

        let pagination = "";
        for (let i = 1; i <= numberOfPages; i++) {
            if (i === 1) {
                pagination += `
<li class="page-item active"><a class="page-link" href="#">${i}</a></li>
                `;
            } else {
                pagination += `
<li class="page-item"><a class="page-link" href="#">${i}</a></li>
                `;
            }
        }
        return pagination;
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