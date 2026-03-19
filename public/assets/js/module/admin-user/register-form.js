import { LoginValidator } from "../login/LoginValidator.js";
import { getRoles } from "./role-form.js";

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

        const firstNameInputID = this.getAttribute("data-firstname-input-id");
        const middleNameInputID = this.getAttribute("data-middlename-input-id");
        const surnameInputID = this.getAttribute("data-surname-input-id");
        const secondSurnameInputID = this.getAttribute("data-secondsurname-input-id");
        const emailInputID = this.getAttribute("data-email-input-id");
        const passwordInputID = this.getAttribute("data-password-input-id");
        const registerUserButtonID = this.getAttribute("data-register-button-id");

        this.outerHTML = `
            <div class="modal-body">
            <form id="registration-form">
                            <label for="new-user-data" class="form-label">Llene los siguientes datos del usuario:</label>
                            <div id="new-user-data">
                                <div class="input-group" id="nameInput">
                                    <span class="input-group-text">Nombres</span>
                                    <input type="text" aria-label="Primer nombre" class="form-control" maxlength="50" id="${firstNameInputID}">
                                    <input type="text" aria-label="Segundo nombre" class="form-control" maxlength="50" id="${middleNameInputID}">
                                </div>

                                <div class="input-group my-1" id="surnameInput">
                                    <span class="input-group-text">Apellidos</span>
                                    <input type="text" aria-label="Primer apellido" class="form-control" maxlength="50" id="${surnameInputID}">
                                    <input type="text" aria-label="Segundo apellido" class="form-control" maxlength="50" id=${secondSurnameInputID}>
                                </div>

                                <div class="input-group my-1" id="${emailInputID}">
                                    <span class="input-group-text">Correo</span>
                                    <input type="email" class="form-control" aria-label="Correo">
                                </div>

                                <div class="input-group mt-1 mb-2" id="${passwordInputID}">
                                    <span class="input-group-text">Contraseña</span>
                                    <input type="password" class="form-control" aria-label="Contraseña">
                                </div>
                            </div>
                           
                        </form>
                        </div>
                    <div id="register-footer" class="modal-footer">
                        <button type="button" id="cancelButtonId" class="btn btn-light" data-bs-dismiss="modal">Cancelar</button>
                        <button type="submit" id="${registerUserButtonID}" class="btn btn-dark">Enviar</button>
                    </div>
        `;
    };
 
};

/**
 * Función que renderiza el formulario de registro en la página.
 * Define el elemento personalizado "register-form" y lo agrega al DOM.
 * @author ariel.teruel@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.1
 * @since 2026/03/17
 * @date 2026/03/18
 */

const renderRegisterUserForm = () => {
    customElements.define("register-form", RegisterForm);

    /*data-firstname-input-id="firstNameID" data-middlename-input-id="middleNameID" data-surname-input-id="surnameID" 
                     data-secondsurname-input-id="secondSurnameID" data-email-input-id="emailID" data-password-input-id="passID" 
                     data-register-button-id="registerButtonID"*/
    
    const registerForm = document.querySelector("#registration-form");
    const emailInput = registerForm.querySelector("input[type=email]");
    const passwordInput = registerForm.querySelector("input[type=password]");
    const firstNameInput = registerForm.querySelector("#nameInput").querySelectorAll("input")[0];
    const middleNameInput = registerForm.querySelector("#nameInput").querySelectorAll("input")[1];
    const surnameInput = registerForm.querySelector("#surnameInput").querySelectorAll("input")[0];
    const secondSurnameInput = registerForm.querySelector("#surnameInput").querySelectorAll("input")[1];
    const registerButton = document.querySelector("#register-footer").querySelector("button[type=submit]");

    return [registerForm, emailInput, passwordInput, 
            firstNameInput, middleNameInput, 
            surnameInput, secondSurnameInput, registerButton];
};

const pushRegisterUserButton = async () => {
        
};

export {renderRegisterUserForm, pushRegisterUserButton};