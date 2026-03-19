/**
 * Petición asíncrona GET que recoge los roles existentes.
 * Basado en ejempl de Fetch API de MDN.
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
        const result = await response.json();
        // console.log(result);
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

/**
 * Método para generar el HTML de las cajas de roles de usuario.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/03/17
 * @since 2026/03/17
 */

const roleCheckboxGeneration = () => {

    // getRoles devuelve roles con nombre e ID en un JSON. 
    // Estos roles se usan para poblar los campos de checkbox inline, generando el HTML 
    // en un bucle.

    const roles = getRoles();
    console.log(roles);

    // Se depura con un JSON dummy.
    // const roles = JSON.parse(`{"1":"Admin","2":"Gestor","3":"Analista","4":"Revisor"}`);
        
    // Conteo de valores en el JSON
    let n = 0;
    for (var key in roles) {
        if (roles.hasOwnProperty(key)) {
            n++;
        }
    }
    const count = n;
    let result = ``;

    // Generación de los checkbox de roles
    for (let i = 1; i <= count; i++)  {
        
        let checkboxRole = 
        `<div class="form-check form-check-inline">
            <input class="form-check-input" type="checkbox" id="roleCheckbox${i}" value="${roles[i]}">
            <label class="form-check-label" for="roleCheckbox${i}">${roles[i]}</label>
        </div>`;
        result = result.concat(checkboxRole);
    }    

    return result;
};

export {getRoles, roleCheckboxGeneration};