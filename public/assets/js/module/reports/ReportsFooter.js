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
            ${this.renderPagination(parseInt(this.numberOfPages))}
        </ul>
    </nav>
</div>
        `;
        //Se dispara un evento para indicar que el pie de página ha sido renderizado
        document.dispatchEvent(new CustomEvent("reports-footer-rendered", { bubbles: true, composed: true }));
    }

    /**
     * Método que establece la página actual.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/22
     * @date 2026/03/22
     * @param {number} page Página a estestablecer en la paginación.
     */
    setCurrentPage(page) {
        this.currentPage = page;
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
        if (this.currentPage === null) {
            this.currentPage = 1;
        }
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

        if (this.currentPage === null) {
            this.currentPage = 1;
        }

        let pagination = "";

        let prevDisabled = " disabled";
        let nextDisabled = " disabled";

        //Si solo hay una página o ninguna
        if (numberOfPages <= 1) {

            pagination += `
<li id="${this.prevAnchorId}" class="page-item${prevDisabled}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-left"></i> Anterior</a></li>
            `;
            if (numberOfPages === 1) {
                pagination += `
<li class="page-item active"><a class="page-link" href="javascript:void(0);">1</a></li>
                `;
            }

            pagination += `
<li id="${this.nextAnchorId}" class="page-item${nextDisabled}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-right"></i> Siguiente</a></li>
            `;

        //Si hay entre 2 y 10 páginas
        } else if (numberOfPages <= 10) {

            if (this.currentPage === 1) {
                prevDisabled = " disabled";
                nextDisabled = "";
            } else if (this.currentPage === numberOfPages) {
                prevDisabled = "";
                nextDisabled = " disabled";
            } else {
                prevDisabled = "";
                nextDisabled = "";
            }

            pagination += `
<li id="${this.prevAnchorId}" class="page-item${prevDisabled}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-left"></i> Anterior</a></li>
            `;

            for (let i = 1; i <= numberOfPages; i++) {
                
                pagination += `
<li class="page-item${i === this.currentPage ? " active" : ""}"><a class="page-link" href="javascript:void(0)">${i}</a></li>
                `;
            }

            pagination += `
<li id="${this.nextAnchorId}" class="page-item${nextDisabled}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-right"></i> Siguiente</a></li>
            `;

        //Si hay más de 10 páginas
        } else if (numberOfPages > 10) {
            
            if (this.currentPage === 1) {
                prevDisabled = " disabled";
                nextDisabled = "";
            } else if (this.currentPage === numberOfPages) {
                prevDisabled = "";
                nextDisabled = " disabled";
            } else {
                prevDisabled = "";
                nextDisabled = "";
            }

            pagination += `
<li id="${this.prevAnchorId}" class="page-item${prevDisabled}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-left"></i> Anterior</a></li>
            `;

            //Mostrar la primera
            pagination += `
<li class="page-item${this.currentPage === 1 ? " active" : ""}"><a class="page-link" href="javascript:void(0)">1</a></li>
            `;

            //Calcular un rango de páginas a mostrar
            //Si la página actual es menor a 2, se muestra desde la página 2
            let start = Math.max(2, this.currentPage - 2); 
            //Si la página actual es mayor a la penúltima página, se muestra hasta la penúltima página
            let end = Math.min(numberOfPages - 1, this.currentPage + 2); 

            //Si la página actual es menor a 4, se muestra hasta la página 6
            if (this.currentPage <= 4) {
                end = 6;
            }

            //Si la página actual es mayor o igual a la penúltima página, se muestra hasta la penúltima página
            if (this.currentPage >= numberOfPages - 3) {
                start = numberOfPages - 5;
            }

            //Si el rango de páginas a mostrar es mayor a 2, se muestra un "..."
            if (start > 2) {
                pagination += `
<li class="page-item disabled"><a class="page-link" href="javascript:void(0)">...</a></li>
                `;
            }

            for (let i = start; i <= end; i++) {
                pagination += `
<li class="page-item${i === this.currentPage ? " active" : ""}"><a class="page-link" href="javascript:void(0)">${i}</a></li>
                `;
            }

            //Si el rango de páginas a mostrar es mayor a 2, se muestra un "..."
            if (end < numberOfPages - 1) {
                pagination += `
<li class="page-item disabled"><a class="page-link" href="javascript:void(0)">...</a></li>
                `;
            }

            //Mostrar la última
            pagination += `
<li class="page-item${this.currentPage === numberOfPages ? " active" : ""}"><a class="page-link" href="javascript:void(0)">${numberOfPages}</a></li>
            `;

            pagination += `
<li id="${this.nextAnchorId}" class="page-item${nextDisabled}"><a class="page-link" href="javascript:void(0);"><i class="bi bi-chevron-right"></i> Siguiente</a></li>
            `;
        }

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