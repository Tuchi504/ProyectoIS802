import { positionCheckboxGeneration, memberTypeCheckboxGeneration } from "./position-comission.js";

class PositionUsers extends HTMLElement {

    async connectedCallback() {

        const positionsAPI = this.getAttribute("position-data-url");
        const membersTypeAPI = this.getAttribute("membertype-data-url");

        const positionCheckBoxes = await positionCheckboxGeneration(positionsAPI);
        const membersTypeCheckBoxes = await memberTypeCheckboxGeneration(membersTypeAPI);

        this.innerHTML = `
            <div id="bodyModalRoles" class="modal-body">
        
                <label for="change-roles" class="form-label">Seleccione las modificaciones en el puesto de la comisión para el usuario</label>
                <label for="change-roles" class="form-label">(Seleccione solo uno)</label>
                <div id="change-position-comission">
                    ${positionCheckBoxes}
                </div>

                <label for="change-roles" class="form-label">Indique el cambio a:</label>
                <label for="change-roles" class="form-label">(Seleccione solo uno)</label>
                <div id="change-member-type">
                    ${membersTypeCheckBoxes}
                </div>

            </div>
        `;

    }
}

const registerPositionUsers = () => {
    customElements.define('change-positions',PositionUsers);
}

export {registerPositionUsers};