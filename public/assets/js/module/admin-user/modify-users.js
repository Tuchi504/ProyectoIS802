import { renderErrorToast } from "../utils/ErrorToast.js";
import { roleCheckboxGeneration } from "./role-form.js";

class ModifyUsers extends HTMLElement {

    async connectedCallback() {

        const rolesAPI = this.getAttribute("role-data-url");

        const roleCheckboxes = await roleCheckboxGeneration(rolesAPI);

        this.innerHTML = `
            <div id="bodyModalRoles" class="modal-body">
        
                <label for="change-roles" class="form-label">Seleccione las modificaciones en los roles para el usuario</label>
                <div id="change-roles">
                    ${roleCheckboxes}
                </div>

            </div>
        `;

    }
}

const registerModifyUsers = () => {
    customElements.define('change-roles',ModifyUsers);
}

export {registerModifyUsers};