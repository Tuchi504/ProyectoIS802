import { renderRegisterUserForm, pushRegisterUserButton, getRegistrationFormData} from './register-form.js';
import { registerNavbar } from "../utils/Navbar.js";
import { registerErrorToast } from "../utils/ErrorToast.js";
import { registerSuccessToast } from '../utils/SuccessToast.js';
import { renderUserContainer, inactiveToggle } from './user-container.js';
import {registerModifyUsers} from './modify-users.js';
import { registerPagination } from '../utils/Pagination.js';
import {registerPositionUsers} from './positions-users.js';
import ActionAdminUser from './Action-admin-user.js';

registerModifyUsers();
registerPagination();
registerPositionUsers();

const main = async () => {

    await renderUserContainer();
    const container = document.querySelector("user-container");
    await renderRegisterUserForm();
    const confirmationButton = document.getElementById('confirmationButton');
    const sendChangesButton = document.getElementById('applyEdit');
    const toggleActive = document.querySelector("input#switch-inactives");
    let listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');
    let modalRoles = document.getElementById('modifyUsers');
    let modalPositions = document.getElementById('modifyUsersPosition');
    const confirmationChgPosition = document.getElementById("confirmationChangePositionButton");
    const modalSuccess = document.getElementById('modalSuccess');
    const modalConfirmation = document.getElementById('exampleModalToggle2');
    const buttonSendReactivateUser = document.getElementById('buttonReactiveUser');
    const buttonSendFireUser = document.getElementById('fireUser');
    let modalChangeDeactivateUser = document.querySelector('#modifyUserDeactivated');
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

    toggleActive.addEventListener("change",
                                inactiveToggle.bind(
                                    null, 1, toggleActive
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
                ActionAdminUser.changeModal(modalRoles,modalPositions,event)
            })
        });
    }

    if(sendChangesButton){
        sendChangesButton.addEventListener("click", () =>{
            let UserContainer = document.querySelector('#user-container');
            ActionAdminUser.sendChanges(modalRoles,modalSuccess,UserContainer);
        });
    }

    if(modalChangeDeactivateUser){
        modalChangeDeactivateUser.addEventListener("hidden.bs.modal",(event)=>{
            const button = event.currentTarget._relatedButton;

            if(button){
                button.classList.remove('disabled');
                event.currentTarget._relatedButton = null;
            }
        });
    }

    if(buttonSendReactivateUser){
        buttonSendReactivateUser.addEventListener("click",()=>{
            let UserContainer = document.querySelector('#user-container');
            ActionAdminUser.sendReactivateUser(modalChangeDeactivateUser,modalSuccess,UserContainer);
        });
    }


    if(modalRoles){
        modalRoles.addEventListener("hidden.bs.modal",(event)=>{
            const button = event.currentTarget._relatedButton;

            if(button){
                button.classList.remove('disabled');
                event.currentTarget._relatedButton = null;
            }
        });
    }

    if(confirmationButton){
        confirmationButton.addEventListener("click",()=>{
            let UserContainer = document.querySelector('#user-container');
            ActionAdminUser.deactivateUser(UserContainer,modalSuccess,modalRoles,modalConfirmation);
        });
    }

    if(confirmationChgPosition){
        confirmationChgPosition.addEventListener("click",()=>{
            let UserContainer = document.querySelector('#user-container');
            ActionAdminUser.sendChangeInPosition(modalPositions,modalSuccess,modalRoles,UserContainer);
        })
    }

};

main();
registerNavbar();
registerErrorToast();
registerSuccessToast();
