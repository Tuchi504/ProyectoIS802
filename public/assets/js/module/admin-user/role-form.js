/**
 * Petición asíncrona GET que recoge los roles existentes.
 * Basado en ejemplo de Fetch API de MDN.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/03/17
 * @since 2026/03/17
 */

async function getRoles() {

    const url = "../../../../api/users/get/roles/index.php";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        let result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

/**
 * Método para generar el HTML de las cajas de roles de usuario
 * a partir de la información de la base.
 * @author ariel.teruel@unah.hn
 * @version 2.0
 * @date 2026/03/22
 * @since 2026/03/17
 * @return Código HTML para mostrar la selección múltiple 
 */

const roleCheckboxGeneration = async () => {

    const roles = await getRoles();
    const n = roles.length;
    let result = ``;

    for (let i = 0; i < n; i++)  {
        
        let checkboxRole = 
        `<div class="form-check">
            <input class="form-check-input" type="checkbox" id="roleCheckbox-${roles[i].id}" value="isRole${roles[i].id}">
            <label class="form-check-label" for="roleCheckbox-${roles[i].id}"><i>${roles[i].name}</i></label>
        </div>`;
        result = result.concat(checkboxRole);
    }    
    return result;
};

export {getRoles, roleCheckboxGeneration};