import { renderRegisterUserForm, pushRegisterUserButton} from './register-form.js';
import { registerErrorToast } from "../utils/ErrorToast.js";

const [form, emailField, passField, fnameField, mnameField, snameField, ssnameField, sendButton] = renderRegisterUserForm();

const apiURL = form.getAttribute("data-api-url");

sendButton.addEventListener("click", 
                            pushRegisterUserButton.bind(
                            null, 
                            apiURL, emailField, passField, 
                            fnameField, mnameField, 
                            snameField, ssnameField, 
                            sendButton
                            )
);

const inputsToValidate = [emailField, passField, fnameField, snameField];

inputsToValidate.forEach(input => {
    input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
            input.classList.remove("is-invalid");
        }
    });
});

registerErrorToast();