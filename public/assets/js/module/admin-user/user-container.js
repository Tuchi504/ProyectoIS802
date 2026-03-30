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
        const users = await userListGeneration(apiURL);
        this.dispatchEvent(new CustomEvent('ready'));

        this.innerHTML = `
        <div id="user-container" class="container container-fluid bg-light rounded border border-2 py-2">

                    <div class="list-group">
                        ${users}
                    </div>
        </div>                        
        `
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

    return customElements.whenDefined("user-container");/*
            .then(() => {
            const usrcontnr = document.querySelector("user-container");
            return new Promise(resolve => {
                usrcontnr.addEventListener('ready', resolve, {once:true});
            });
        });*/
};

export {renderUserContainer};