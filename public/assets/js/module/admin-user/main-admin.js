import { renderRegisterUserForm, pushRegisterUserButton, getRegistrationFormData} from './register-form.js';
import { registerNavbar } from "../utils/Navbar.js";
import { registerErrorToast } from "../utils/ErrorToast.js";
import { renderUserContainer } from './user-container.js';
import {registerModifyUsers} from './modify-users.js';
import ActionAdminUser from './Action-admin-user.js';

registerModifyUsers();

const main = async () => {
    await renderUserContainer();
    await renderRegisterUserForm();

    const sendChangesButton = document.getElementById('applyEdit');

    const listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');

    let modalRoles = document.getElementById('modifyUsers');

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

    if(listOfUsers){
        listOfUsers.forEach(item => {
        item.addEventListener("click", (event) => {
                ActionAdminUser.changeModal(modalRoles,event)
            })
        });
    }
    
    if(sendChangesButton){
        sendChangesButton.addEventListener("click", () =>{
            ActionAdminUser.sendChanges(modalRoles);
        });
    }

    if(modalRoles){
        modalRoles.addEventListener("hidden.bs.modal",(event)=>{
            const button = event.currentTarget._relatedButton;

            button.classList.remove('disabled');

            event.currentTarget._relatedButton = null;
        });
    }

};

main();
registerNavbar();
registerErrorToast();
