
/**
 * Función que se encarga de obtener los puestos existentes.
 * 
 * @author ariel.teruel@unah.hn cesarmarquez@unah.hn
 * @version 1.0
 * @date 2026/03/30
 * @since 2026/03/30
 * @param {String} url lugar donde se hará la petición.
 * @returns {JSON}
 */
async function getPositions(url) {

    try {
        const response = await fetch(url,{
            method: 'GET'
        });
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
 * Permite construir el codigo HTML para la selección de los tipos de puestos existentes.
 * 
 * @author ariel.teruel@unah.hn cesarmarquez@unah.hn
 * @version 1.0
 * @date 2026/03/30
 * @since 2026/03/30
 * 
 * @param {String} url lugar donde se hará la petición.
 * @returns Código HTML para mostrar la selección múltiple 
 */
const positionCheckboxGeneration = async (url) => {

    const positions = await getPositions(url);
    const n = positions.length;
    let result = ``;

    for (let i = 0; i < n; i++)  {
        
        let checkboxRole = 
        `<div class="form-check">
            <input class="form-check-input position-checkbox" type="checkbox" id="positionCheckbox-${positions[i].id}" value="${positions[i].id}">
            <label class="form-check-label" for="positionCheckbox-${positions[i].id}"><i class="positionsName">${positions[i].name}</i></label>
        </div>`;
        result = result.concat(checkboxRole);
    }    
    return result;
};

/**
 * Permite construir el codigo HTML para la selección de los tipos de miembros.
 * 
 * @author ariel.teruel@unah.hn cesarmarquez@unah.hn
 * @version 1.0
 * @date 2026/03/30
 * @since 2026/03/30
 * @param {String} url lugar donde se hará la petición.
 * @return Código HTML para mostrar la selección múltiple 
 */
const memberTypeCheckboxGeneration = async (url) => {

    const membertypes = await getMemberTypes(url);
    const membertypesdata = membertypes.data;

    const n = membertypesdata.length;
    let result = ``;


    for (let i = 0; i < n; i++)  {
        
        let checkboxRole = 
        `<div class="form-check">
            <input class="form-check-input membertype-checkbox" type="checkbox" id="membertypeCheckbox-${membertypesdata[i].idMemberType}" value="${membertypesdata[i].idMemberType}">
            <label class="form-check-label" for="membertypeCheckbox-${membertypesdata[i].idMemberType}"><i class="membertypeName">${membertypesdata[i].name}</i></label>
        </div>`;
        result = result.concat(checkboxRole);
    }    
    return result;
};

/**
 * Función que se encarga de obtener los tipos de miembros disponibles.
 * 
 * @author ariel.teruel@unah.hn cesarmarquez@unah.hn
 * @version 1.0
 * @date 2026/03/30
 * @since 2026/03/30
 * 
 * @param {String} url lugar donde se hará la petición.
 * @returns {JSON}
 */
async function getMemberTypes(url) {

    try {
        const response = await fetch(url,{
            method: 'GET'
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        let result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

export {getPositions,positionCheckboxGeneration,getMemberTypes,memberTypeCheckboxGeneration};