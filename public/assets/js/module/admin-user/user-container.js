import ActionAdminUser from './Action-admin-user.js';
import { userPageGeneration } from "./user-page.js";

/** 
 * Clase que genera al contenedor de la vista de usuarios registrados y su lista,
 * definiéndolos como un elemento HTML personalizado e invocando las funciones asíncronas
 * requeridas. También configura al elemento de paginación con el número correcto de páginas.
 * @author ariel.teruel@unah.hn
 * @version 3.0
 * @since 2026/03/23
 * @date 2026/04/03
*/

class UserContainer extends HTMLElement {

    async connectedCallback() {

        const apiURL = this.getAttribute('data-api-url');
        let pageNumber = this.getAttribute('data-page-number');
        let activeUsers = this.getAttribute('boolean-active-users'); //=== 'true'
        
        if (pageNumber === null) {
            pageNumber = 1
            this.setAttribute('data-page-number', 1)
        } else {
            pageNumber = parseInt(pageNumber);
        }
        
        if (activeUsers === null) {
            activeUsers = true;
            this.setAttribute("boolean-active-users", "true");
        } else {
            activeUsers = activeUsers === "true";
        }
        
        const userPage = await userPageGeneration(apiURL, pageNumber, activeUsers);
        this.dispatchEvent(new CustomEvent('ready'));

        document.addEventListener("pagination-rendered", assignPagingElements.bind(null, this), {once: true});

        this.innerHTML = `
            <div id="user-container" class="container container-fluid bg-light rounded border border-2 py-2">

                        <div class="list-group">
                            ${userPage.userPageHtml}
                        </div>
            </div>
            <custom-pagination data-pagination-ul-id="user-pagination" data-prev-anchor-id="previous-page" data-next-anchor-id="next-page" data-number-of-pages="${userPage.numberOfPages}" current-page="${pageNumber}"></custom-pagination>
        `;

        document.querySelector("input#switch-inactives").disabled = false;
    }
};

// if (!customElements.get("user-container")) {
//     customElements.define("user-container", UserContainer);
// }


/** 
 * Define el elemento personalizado HTML. 
 * 
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @since 2026/03/23
 * @date 2026/03/23
*/

async function renderUserContainer() {

    customElements.define("user-container", UserContainer);
    return customElements.whenDefined("user-container");
};

/**
 * Función que coloca los Listeners a los elementos de paginación.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2024/04/03
 * @since 2024/04/03
 * @param {HTMLElement} container El contenedor con la lista de usuarios y paginación
 */
function assignPagingElements (container = document.createElement("user-container")) {

    const pagination = container.querySelector("custom-pagination");
    const pageLi = pagination.querySelectorAll("li");

    for (let Elem of pageLi) {

        let pageLink = Elem.querySelector("a");
        let pageNumber = parseInt(pageLink.text);
        let activeBool = (container.getAttribute("boolean-active-users") === 'true');

        if (!isNaN(pageNumber)) {
            Elem.addEventListener("click", changeUserPage.bind(null, container, 
                pageNumber, activeBool));
        } else if (Elem.id === pagination.getAttribute("data-prev-anchor-id") && !Elem.classList.contains("disabled")) {
            Elem.addEventListener("click", changeUserPage.bind(null, container, 
                pagination.getCurrentPage() - 1, activeBool));
        } else if (Elem.id === pagination.getAttribute("data-next-anchor-id") && !Elem.classList.contains("disabled")) {
            Elem.addEventListener("click", changeUserPage.bind(null, container, 
                pagination.getCurrentPage() + 1, activeBool));
        };
        
    }
}


/**
 * Función que actualiza el contenedor de usuarios. 
 * @author ariel.teruel@unah.hn cesarmarquez@unah.hn
 * @version 2.0
 * @date 2026/04/08
 * @since 2024/04/03
 * @param {HTMLElement} container El UserContainer 
 * @param {number} newPage La página seleccionada
 * @param {boolean} boolActiveUsers Define búsqueda de usuarios activos o inactivos
 */
function changeUserPage (container = document.createElement("user-container"), newPage = 1, boolActiveUsers = true) {

    let parent = container.parentElement;
    let newContainer = document.createElement("user-container");
    newContainer.id = "user-container";
    newContainer.setAttribute("data-api-url", container.getAttribute("data-api-url"));
    newContainer.setAttribute("data-page-number", newPage);
    newContainer.setAttribute("boolean-active-users", boolActiveUsers);

    container.classList.add("disappear");
    container.addEventListener("animationend", () => {
        parent.replaceChild(newContainer, container);

        setTimeout(()=>{

            let listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');
            let modalPositionsCycle = document.querySelector('#modifyUsersPosition');
            let modalRolesCycle = document.querySelector('#modifyUsers');
            let modalChangeDeactivateUser = document.querySelector('#modifyUserDeactivated');

            if(listOfUsers){
                listOfUsers.forEach(item =>{
                    let state = item.querySelector("#userStateN");
                    let textState = state.innerText;

                    if(textState=="activo"){
                        item.addEventListener("click",(event)=>{
                            ActionAdminUser.changeModal(modalRolesCycle,modalPositionsCycle,event);
                        });
                    }else{
                        item.addEventListener("click",(event)=>{
                            ActionAdminUser.changeDeactivateUser(modalChangeDeactivateUser,event);
                        });
                    }
                });
            }

        },1500);

    } , {once:true})

}

/**
 * Función que se sirve de changeUserPage para inhabilitar el switch de inactivos tras su uso.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/04/03
 * @since 2024/04/03 
 * @param {number} newPage La página seleccionada
 * @param {boolean} boolActiveUsers Define búsqueda de usuarios activos o inactivos
 * @param {HTMLElement} inputSwitch El toggle
 */
function inactiveToggle (newPage = 1, inputSwitch = new HTMLInputElement()) {

    let container = document.querySelector("user-container");
    inputSwitch.disabled = true;
    changeUserPage(container, newPage, !inputSwitch.checked);
}

export {renderUserContainer, inactiveToggle};