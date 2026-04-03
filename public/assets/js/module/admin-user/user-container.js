import { userPageGeneration } from "./user-page.js";

/** 
 * Clase que genera al contenedor de la vista de usuarios registrados y su lista,
 * definiéndolos como un elemento HTML personalizado e invocando las funciones asíncronas
 * requeridas. También configura al elemento de paginación con el número correcto de páginas.
 * @author ariel.teruel@unah.hn
 * @version 2.0
 * @since 2026/03/23
 * @date 2026/03/31
*/

class UserContainer extends HTMLElement {

    async connectedCallback() {

        const apiURL = this.getAttribute('data-api-url');
        const userPage = await userPageGeneration(apiURL);
        this.dispatchEvent(new CustomEvent('ready'));

        if (userPage.numberOfPages === undefined) userPage.numberOfPages = 5;

        this.innerHTML = `
            <custom-pagination data-pagination-ul-id="user-pagination" data-prev-anchor-id="previous-page" data-next-anchor-id="next-page" data-number-of-pages="${userPage.numberOfPages}"></custom-pagination>
            <div id="user-container" class="container container-fluid bg-light rounded border border-2 py-2">

                        <div class="list-group">
                            ${userPage.userPageHtml}
                        </div>
            </div>
        `;
    }
};

if (!customElements.get("user-container")) {
    customElements.define("user-container", UserContainer);
}


/** 
 * Define el elemento personalizado HTML. 
 * 
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @since 2026/03/23
 * @date 2026/03/23
*/

async function renderUserContainer() {

    return customElements.whenDefined("user-container");
};

export {renderUserContainer};