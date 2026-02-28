import { handleLoginResponse } from "./response-handler.js";

class LoginForm extends HTMLElement {

    connectedCallback() {

        const apiURL = this.getAttribute("data-url-api");
        const emailInputId = this.getAttribute("data-email-input-id");
        const passwordInputId = this.getAttribute("data-password-input-id");
        const loginButtonId = this.getAttribute("data-login-button-id");

        this.outerHTML = `
        <main class="form-signin w-100 m-auto">
            <div id="loginForm" data-api-url="${apiURL}">
                <h1 class="h3 mb-3 fw-normal">Inicio de sesión</h1>
                <div class="form-floating">
                    <input type="email" class="form-control" id="${emailInputId}" placeholder="name@example.com">
                    <label for="${emailInputId}">Correo electrónico</label>
                </div>
                <div class="form-floating">
                    <input type="password" class="form-control" id="${passwordInputId}" placeholder="Contraseña">
                    <label for="${passwordInputId}">Contraseña</label>
                </div>
                <button class="btn btn-primary w-100 py-2" type="submit" id="${loginButtonId}">Iniciar sesión</button>
                <p class="mt-5 mb-3 text-body-secondary"> Todos los derechos reservados &copy; 2026</p>
            </div>
        </main>
        `;
    }
}

const renderLoginForm = () => {

    customElements.define("login-form", LoginForm);

    const loginForm = document.querySelector("#loginForm");
    const emailInput = document.querySelector("#emailInput");
    const passwordInput = document.querySelector("#passwordInput");
    const loginButton = document.querySelector("#loginButton");

    return [loginForm, emailInput, passwordInput, loginButton];
};

const pushLoginFormButton = async (apiURL, emailInput, passwordInput, clickEvent) => {

    // Validator.sanitizeInput(emailInput);
    // Validator.sanitizeInput(passwordInput);

    // const errores = [];

    // if (!Validator.isEmail(emailInput)) {
    //     errores.push("El correo electrónico no es válido.");
    // }

    // if (!Validator.isNotEmpty(passwordInput)) {
    //     errores.push("La contraseña no puede estar vacía.");
    // }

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
        
        console.error("Error al enviar la solicitud de login:", error);
    }
};

export {
    renderLoginForm,
    pushLoginFormButton
};