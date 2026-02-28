import { renderLoginForm, pushLoginFormButton } from "./module/login.js";

const [loginForm, emailInput, passwordInput, loginButton] = renderLoginForm();

const apiURL = loginForm.getAttribute("data-api-url");

loginButton.addEventListener(
    "click",
    pushLoginFormButton.bind(
        null, 
        apiURL,
        emailInput,
        passwordInput
    )
);