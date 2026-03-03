import { renderLoginForm, pushLoginFormButton } from "./module/login.js";
import { setErrorToast } from "./module/ErrorToast.js";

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

const inputsToValidate = [emailInput, passwordInput];

inputsToValidate.forEach(input => {
    input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
            input.classList.remove("is-invalid");
        }
    });
});

setErrorToast();