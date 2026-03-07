import { handleLoginResponse } from "./login-response-handler.js";
import { LoginValidator } from "./LoginValidator.js";
import { renderErrorToast } from "../utils/ErrorToast.js";

/**
 * Clase que representa el formulario de inicio de sesión.
 * Se encarga de renderizar el formulario y manejar la lógica de validación y envío de datos.
 * @author jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/01
 */
class LoginForm extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es agregado al DOM.
     * Renderiza el formulario de inicio de sesión.
     * Define los atributos necesarios para configurar el formulario, como la URL de la API y los IDs de los elementos del formulario.
     * @author jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/01
     * @returns {void} No retorna ningún valor.
     */
    connectedCallback() {

        const apiURL = this.getAttribute("data-api-url");
        const emailInputId = this.getAttribute("data-email-input-id");
        const passwordInputId = this.getAttribute("data-password-input-id");
        const loginButtonId = this.getAttribute("data-login-button-id");

        this.outerHTML = `
<main id="loginForm" data-api-url="${apiURL}" class="container d-flex align-items-center justify-content-center">
    <div class="container shadow rounded bg-white">
        <div class="row">
            <div class="text-center">
                <h1>Sistema de Reportes Anónimos de Riesgos Ocupacionales</h1>
            </div>
        </div>
        <div class="row">
            <div class="text-center my-2">
                <h2>Inicio de Sesión</h2>
            </div>
        </div>
        <div class="row">
            <div class="form-floating mb-3">
                <input type="email" class="form-control" id="${emailInputId}" placeholder="name@example.com">
                <label for="${emailInputId}">Correo electrónico</label>
            </div>
        </div>
        <div class="row">
            <div class="form-floating mb-3">
                <input type="password" class="form-control" id="${passwordInputId}" placeholder="Contraseña">
                <label for="${passwordInputId}">Contraseña</label>
            </div>
        </div>
        <div class="row d-flex justify-content-center text-center">
            <button class="btn btn-primary py-2" type="submit" id="${loginButtonId}">Iniciar sesión</button>
            <p class="mt-5 mb-3 text-body-secondary"> Todos los derechos reservados &copy; 2026</p>
        </div>
    </div>
</main>
        `;
    }
}

/**
 * Función que renderiza el formulario de inicio de sesión en la página.
 * Define el elemento personalizado "login-form" y lo agrega al DOM.
 * Obtiene referencias a los elementos del formulario (formulario, campos de correo electrónico y contraseña, botón de inicio de sesión) y los retorna en un array.
 * @author jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 * @returns {Array} Un array que contiene los HTMLInputs del formulario, correo electrónico, contraseña y botón de inicio de sesión.
 */
const renderLoginForm = () => {

    customElements.define("login-form", LoginForm);

    const loginForm = document.querySelector("#loginForm");
    const emailInput = document.querySelector("#loginForm").querySelector("input[type=email]");
    const passwordInput = document.querySelector("#loginForm").querySelector("input[type=password]");
    const loginButton = document.querySelector("#loginForm").querySelector("button[type=submit]");

    return [loginForm, emailInput, passwordInput, loginButton];
};

/**
 * Función que maneja el evento de clic en el botón de inicio de sesión.
 * @author jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/01
 * @param {string} apiURL La URL de la API a la que se enviarán los datos de inicio de sesión.
 * @param {HTMLInputElement} emailInput El campo de entrada para el correo electrónico.
 * @param {HTMLInputElement} passwordInput El campo de entrada para la contraseña.
 * @returns {void} No retorna ningún valor.
 */
const pushLoginFormButton = async (apiURL, emailInput, passwordInput) => {

    LoginValidator.sanitizeInput(emailInput);

    const errores = [];

    if (!LoginValidator.isEmail(emailInput.value)) {
        errores.push("El correo electrónico no es válido.");
        emailInput.classList.add("is-invalid");
    }

    if (!LoginValidator.isNotEmpty(passwordInput.value)) {
        errores.push("La contraseña no puede estar vacía.");
        passwordInput.classList.add("is-invalid");
    }

    if (errores.length > 0) {

        renderErrorToast(errores.join("<br>"));
        return;
    }

    const data = {
        email: emailInput.value,
        password: passwordInput.value
    };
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

        handleLoginResponse(response);

    } catch (error) {
        
        renderErrorToast("Error al iniciar sesión.");
        return;
    }
};

export {
    renderLoginForm,
    pushLoginFormButton
};