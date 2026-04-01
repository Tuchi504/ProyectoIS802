import { renderErrorToast } from "../utils/ErrorToast.js";
import { roleCheckboxGeneration } from "./role-form.js";
import { positionCheckboxGeneration } from "./position-comission.js";



class ModifyUsers extends HTMLElement {

    async connectedCallback() {

        const rolesAPI = this.getAttribute("role-data-url");
        const positionsAPI = this.getAttribute("position-data-url");

        const roleCheckboxes = await roleCheckboxGeneration(rolesAPI);
        const positionCheckBoxes = await positionCheckboxGeneration(positionsAPI);

        this.innerHTML = `
            <div id="bodyModalRoles" class="modal-body">
        
                <label for="change-roles" class="form-label">Seleccione las modificaciones en los roles para el usuario</label>
                <div id="change-roles">
                    ${roleCheckboxes}
                </div>

                <label for="change-roles" class="form-label">Seleccione las modificaciones en el puesto de la comisión para el usuario</label>
                <div id="change-position-comission">
                    ${positionCheckBoxes}
                </div>
            </div>
        `;

    }
}

const registerModifyUsers = () => {
    customElements.define('change-roles',ModifyUsers);
}

export {registerModifyUsers};