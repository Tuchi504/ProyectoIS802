import { userListGeneration } from "./user-list.js";

/** 
 * Clase que genera al contenedor de la vista de usuarios registrados y su lista,
 * definiéndolos como un elemento HTML personalizado e invocando las funciones asíncronas
 * requeridas. 
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @since 2026/03/23
 * @date 2026/03/23
*/

class UserContainer extends HTMLElement {

    async connectedCallback() {

        const apiURL = this.getAttribute('data-api-url');
        const users = `<p>¡Aquí irá la lista de usuarios!</p>`;

        this.outerHTML = `
        <div id="user-container" class="container container-fluid bg-light rounded border border-2 py-2">

                    <div class="list-group">
                        ${users}
                    </div>
        </div>                        
        `
    }
}

async function renderUserContainer() {
    customElements.define("user-container", UserContainer);
}

export {renderUserContainer};