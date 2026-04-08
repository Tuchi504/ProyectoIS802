import { RegisterValidator } from "./RegisterValidator.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { roleCheckboxGeneration } from "./role-form.js";
import { renderSuccessToast } from "../utils/SuccessToast.js";
import { ServerException } from "../utils/ServerException.js";
// import { handleLoginResponse } from "../login-response-handler.js";


/** 
 * Abstracción del formulario para registrar un nuevo usuario.
 * Contiene el HTML y el código de creación de HTML según los parámetros recibidos.
 * @author ariel.teruel@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/03/17
 * @date 2026/03/17
*/
class RegisterForm extends HTMLElement {

    async connectedCallback() {

        const firstNameInputID = this.getAttribute("data-firstname-input-id");
        const middleNameInputID = this.getAttribute("data-middlename-input-id");
        const surnameInputID = this.getAttribute("data-surname-input-id");
        const secondSurnameInputID = this.getAttribute("data-secondsurname-input-id");
        const emailInputID = this.getAttribute("data-email-input-id");
        const passwordInputID = this.getAttribute("data-password-input-id");
        const registerUserButtonID = this.getAttribute("data-register-button-id");
        const apiURL = this.getAttribute("data-api-url");
        const rolesAPI = this.getAttribute("role-data-url");
        const roleCheckboxes = await roleCheckboxGeneration(rolesAPI);
        this.dispatchEvent(new CustomEvent('ready'));

        this.outerHTML = `
            <div class="modal-body">
            <form id="registration-form" data-api-url="${apiURL}">
                            <label for="new-user-data" class="form-label">Llene los siguientes datos del usuario:</label>
                            <div id="new-user-data">
                                <div class="input-group" id="nameInput">
                                    <span class="input-group-text">Nombres</span>
                                    <input type="text" aria-label="Primer nombre" class="form-control" placeholder="Primer nombre" maxlength="50" id="${firstNameInputID}">
                                    <input type="text" aria-label="Segundo nombre" class="form-control" placeholder="Segundo nombre (opcional)" maxlength="50" id="${middleNameInputID}">
                                </div>

                                <div class="input-group my-1" id="surnameInput">
                                    <span class="input-group-text">Apellidos</span>
                                    <input type="text" aria-label="Primer apellido" class="form-control" placeholder="Primer apellido" maxlength="50" id="${surnameInputID}">
                                    <input type="text" aria-label="Segundo apellido" class="form-control" placeholder="Segundo apellido (opcional)" maxlength="50" id=${secondSurnameInputID}>
                                </div>

                                <div class="input-group my-1" id="${emailInputID}">
                                    <span class="input-group-text">Correo</span>
                                    <input type="email" aria-label="Correo" class="form-control" placeholder="mail@example.com">
                                </div>

                                <div class="input-group mt-1 mb-2" id="${passwordInputID}">
                                    <span class="input-group-text">Contraseña</span>
                                    <input type="password" aria-label="Contraseña" placeholder="Escriba su contraseña" class="form-control" >
                                </div>
                            </div>

                            <label for="new-user-roles" class="form-label">Seleccione los roles que asignar al nuevo usuario.</label>
                            <div id="new-user-roles">
                                ${roleCheckboxes}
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
 * @version 2.0
 * @since 2026/03/17
 * @date 2026/03/18
 * @returns datos para identificar al formulario, los datos ingresados, y el botón de envío
 */

async function renderRegisterUserForm() {
    customElements.define("register-form", RegisterForm);
    return customElements.whenDefined("register-form")
            .then(() => {
            const form = document.querySelector("register-form");
            return new Promise(resolve => {
                form.addEventListener('ready', resolve, {once:true});
            });
        });
};

/**
 * Esta función retorna los datos necesarios para activar un EventListener
 * en el formulario, para que este envíe los datos de registro.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @since 2026/03/22
 * @date 2026/03/22
 * @returns datos para identificar al formulario, los datos ingresados, y el botón de envío
 */

const getRegistrationFormData = () => {

    const registerForm = document.querySelector("#registration-form");
    const emailInput = registerForm.querySelector("input[type=email]");
    const passwordInput = registerForm.querySelector("input[type=password]");
    const firstNameInput = registerForm.querySelector("#nameInput").querySelectorAll("input")[0];
    const middleNameInput = registerForm.querySelector("#nameInput").querySelectorAll("input")[1];
    const surnameInput = registerForm.querySelector("#surnameInput").querySelectorAll("input")[0];
    const secondSurnameInput = registerForm.querySelector("#surnameInput").querySelectorAll("input")[1];
    const registerButton = document.querySelector("#register-footer").querySelector("button[type=submit]");
    const roleBoxes = document.querySelector("#new-user-roles").querySelectorAll("div > div.form-check > input");

    return [registerForm, emailInput, passwordInput, 
            firstNameInput, middleNameInput, 
            surnameInput, secondSurnameInput, registerButton, roleBoxes];
};

/**
 * Realiza el envío de datos de registro del usuario, así como las validaciones. 
 * @author ariel.teruel@unah.hn
 * @version 2.0
 * @since 2026/03/18
 * @date 2026/03/30
 * @param {String} apiURL 
 * @param {HTMLInputElement} emailInput 
 * @param {HTMLInputElement} passwordInput 
 * @param {HTMLInputElement} fname 
 * @param {HTMLInputElement} mname 
 * @param {HTMLInputElement} sname 
 * @param {HTMLInputElement} ssname 
 * @param {Array} roles
 */
const pushRegisterUserButton = async (apiURL, emailInput, passwordInput, fname, mname, sname, ssname, roles) => {
    
    // Recuperar los ID de los roles escogidos y validar
    let chosenRoles = [];
    for (let elem of roles) {
        if (elem.checked === true) {
            let myIdentifier = elem.id.split("-");
            chosenRoles.push(myIdentifier[1]);
        }
    }
    chosenRoles = chosenRoles.join(",");
    let errores = [];

    if (chosenRoles.length === 0) {
        errores.push("Necesita seleccionar al menos un rol para el usuario.");
    }

    // Validar demás campos
    const validation = RegisterValidator.validateData(emailInput, passwordInput, fname, mname, sname, ssname);
    let [validationResult, validationErrors] = [validation.data, validation.errors];
    errores.push(...validationErrors);

    // Generar error de validación
    if (errores.length > 0) {

        renderErrorToast(errores.join("<br>"));
        return;
    }

    // Designar datos de envío 
    [emailInput, passwordInput, fname, mname, sname, ssname] = validationResult;

    const data = {
        email: emailInput.value,
        password: passwordInput.value,
        first_name: fname.value,
        middle_name: mname.value,
        last_name: sname.value,
        second_last_name: ssname.value,
        roles: chosenRoles
    };

    // Realización de petición y manejo de respuesta
    try {
         const response = await fetch(
            apiURL,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const processedResponse = await response.json();

        if (!response.ok || processedResponse.status === false) {
            throw new ServerException("Ocurrió un error de servidor.");
        } else {
            renderSuccessToast(`El usuario ha sido creado con ID "${processedResponse.ID_USER}".`);
            wipeFields(emailInput, passwordInput, fname, mname, sname, ssname, roles);
        }

    } catch (e) {

        if (e instanceof ServerException) {
            renderErrorToast(e.message);
        } else {
            renderErrorToast("Ocurrió un error desconocido.");
        }

    }
            
};

/**
 * Función para limpiar el formulario de registro cuando se realizó con éxito.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/03/30
 * @since 2026/03/30
 * @param {HTMLInputElement} emailInput Correo 
 * @param {HTMLInputElement} passwordInput Contraseña 
 * @param {HTMLInputElement} fname Primer nombre
 * @param {HTMLInputElement} mname Segundo nombre
 * @param {HTMLInputElement} sname Primer apellido
 * @param {HTMLInputElement} ssname Segundo apellido
 * @param {Array} roles Arreglo con los roleCheckbox (que también son HTMLInputElement)
 */
function wipeFields (emailInput, passwordInput, fname, mname, sname, ssname, roles) {
    
    let Array = [emailInput, passwordInput, fname, mname, sname, ssname];
    
    for (let Elem of Array) {
        Elem.value = "";
    }

    for (let role of roles) {
        role.checked = false;
    }
}

export {renderRegisterUserForm, pushRegisterUserButton, getRegistrationFormData};