import { LoginValidator } from "../login/LoginValidator.js";
import { getRoles } from "./role-fetch.js";

/** 
 * Abstracción del formulario para registrar un nuevo usuario.
 * Contiene el HTML y el código de creación de HTML según los parámetros recibidos.
 * @author ariel.teruel@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/03/17
 * @date 2026/03/17
*/
class RegisterForm extends HTMLElement {

    connectedCallback() {

        console.log("TOdo aqui bien");
        const firstNameInputID = this.getAttribute("data-firstname-input-id");
        const middleNameInputID = this.getAttribute("data-middlename-input-id");
        const surnameInputID = this.getAttribute("data-surname-input-id");
        const secondSurnameInputID = this.getAttribute("data-secondsurname-input-id");
        const emailInputID = this.getAttribute("data-email-input-id");
        const passwordInputID = this.getAttribute("data-password-input-id");
        const roleInputID = this.getAttribute("data-role-form-id");
        const registerUserButtonID = this.getAttribute("data-register-button-id");

        // getRoles devuelve roles con nombre e ID en un JSON. 
        // Estos roles se usan para poblar los campos de checkbox inline, generando el HTML 
        // en un bucle.
        // Se depura con un JSON comparable.
        // const roles = getRoles();
        const roles = JSON.parse(`{"1":"Admin","2":"Gestor","3":"Analista","4":"Revisor"}`);
        
        // Conteo de valores en el JSON
        let n = 0;
        for (var key in roles) {
            if (roles.hasOwnProperty(key)) {
                n++;
            }
        }
        const count = n;
        let result = ``;

        // Generación de los checkbox de roles
        for (let i = 1; i <= n; i++)  {

            let checkboxRole = 
            `<div class="form-check form-check-inline">
                <input class="form-check-input" type="checkbox" id="inlineCheckbox${i}" value="${roles[i]}">
                <label class="form-check-label" for="inlineCheckbox${i}">${roles[i]}</label>
            </div>`;
            result = result.concat(checkboxRole);
        }

        this.outerHTML = `
            <div class="modal-body">
            <form id="registration-form">
                            <label for="new-user-data" class="form-label">Llene los siguientes datos del usuario:</label>
                            <div id="new-user-data">
                                <div class="input-group" id="nameInput">
                                    <span class="input-group-text">Nombres</span>
                                    <input type="text" aria-label="Primer nombre" class="form-control" id="${firstNameInputID}">
                                    <input type="text" aria-label="Segundo nombre" class="form-control" id="${middleNameInputID}">
                                </div>

                                <div class="input-group my-1" id="surnameInput">
                                    <span class="input-group-text">Apellidos</span>
                                    <input type="text" aria-label="Primer apellido" class="form-control" id="${surnameInputID}">
                                    <input type="text" aria-label="Segundo apellido" class="form-control" id=${secondSurnameInputID}>
                                </div>

                                <div class="input-group my-1" id="${emailInputID}">
                                    <span class="input-group-text">Correo</span>
                                    <input type="email" class="form-control" placeholder="Correo" aria-label="Correo">
                                </div>

                                <div class="input-group mt-1 mb-2" id="${passwordInputID}">
                                    <span class="input-group-text">Contraseña</span>
                                    <input type="password" class="form-control" placeholder="Contraseña" aria-label="Contraseña">
                                </div>
                            </div>

                            <label for="${roleInputID}" class="form-label">Seleccione uno o más roles para el nuevo usuario:</label>
                            <div id="${roleInputID}">
                                ${result}
                            </div>
                        </form>
                        </div>
                    <div class="modal-footer">
                        <button type="button" id="cancelButtonId" class="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                        <button type="submit" id="${registerUserButtonID}" class="btn btn-dark">Enviar</button>
                    </div>
        `;
        console.log("Muy, muy bien");
    };
 
};

/**
 * Función que renderiza el formulario de registro en la página.
 * Define el elemento personalizado "register-form" y lo agrega al DOM.
 * @author ariel.teruel@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/03/17
 * @date 2026/03/17
 */

const renderRegisterUserForm = () => {
    customElements.define("register-form", RegisterForm);
    
    const registerForm = document.querySelector("#registration-form");
    return registerForm;
};

const pushRegisterUserButton = async () => {
        
};

export {renderRegisterUserForm, pushRegisterUserButton};