import { renderRegisterUserForm, pushRegisterUserButton, getRegistrationFormData} from './register-form.js';
import { registerNavbar } from "../utils/Navbar.js";
import { registerErrorToast } from "../utils/ErrorToast.js";
import { renderUserContainer } from './user-container.js';

const main = async () => {
    await renderUserContainer();
    await renderRegisterUserForm();

    const [form, emailField, passField, fnameField, mnameField, snameField, ssnameField, sendButton, roles] = getRegistrationFormData();
    const apiURL = form.getAttribute("data-api-url");

    sendButton.addEventListener("click", 
                                pushRegisterUserButton.bind(
                                null, 
                                apiURL, emailField, passField, 
                                fnameField, mnameField, 
                                snameField, ssnameField, 
                                roles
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
};

main();
registerNavbar();
registerErrorToast();
