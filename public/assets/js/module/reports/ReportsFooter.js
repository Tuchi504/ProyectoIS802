class ReportsFooter extends HTMLElement {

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

const registerReportsFooter = () => {

    customElements.define("reports-footer", ReportsFooter);
}

export { registerReportsFooter };