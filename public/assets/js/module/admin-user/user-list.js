/**
 * Petición asíncrona GET que recoge los usuarios activos.
 * Basado en ejemplo de Fetch API de MDN.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/03/23
 * @since 2026/03/23
 */

async function getUsers(url) {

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
};

/**
 * Función que arma HTML de los ítems de usuarios activos
 * a partir de la información de getUsers().  
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/03/23
 * @since 2026/03/23
 */

const userListGeneration = async (url) => {

    const users = await getUsers(url);
    let result = ``;

    console.log(users.data);
    for(let Elem of users.data) {
        let state = Elem.state.toLowerCase(Elem.state);
        let userBox = 
        `
            <button class="list-group-item list-group-item-action">

                <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1" id="containerUserFullName">${Elem.first_name} ${Elem.middle_name} ${Elem.last_name} ${Elem.second_last}</h5>
                    <small>${Elem.email}</small>
                </div>

                <p class="mb-1">Tiene los roles: ${Elem.roles}</p>
                <small>Con <b>ID</b> <b id="containerIdUser">${Elem.id}</b> y estado "${state}"</small>

            </button>
        `

        result = result.concat(userBox);
    }
    return result;
};

export {userListGeneration};