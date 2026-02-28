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
                <h1 class="h3 mb-3 fw-normal">Please sign in</h1>
                <div class="form-floating">
                    <input type="email" class="form-control" id="${emailInputId}" placeholder="name@example.com">
                    <label for="${emailInputId}">Email address</label>
                </div>
                <div class="form-floating">
                    <input type="password" class="form-control" id="${passwordInputId}" placeholder="Password">
                    <label for="${passwordInputId}">Password</label>
                </div>
                <div class="form-check text-start my-3">
                    <input class="form-check-input" type="checkbox" value="remember-me" id="checkDefault">
                    <label class="form-check-label" for="checkDefault">Remember me</label>
                </div>
                <button class="btn btn-primary w-100 py-2" type="submit" id="${loginButtonId}">Sign in</button>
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

    //Validaciones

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