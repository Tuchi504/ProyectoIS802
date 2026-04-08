/**
 * Petición asíncrona GET que recoge los usuarios para una página dada,
 * ya sean activos o inactivos. 
 * Basado en ejemplo de Fetch API de MDN.
 * @author ariel.teruel@unah.hn
 * @version 2.0
 * @date 2026/03/31
 * @since 2026/03/23
 */

async function getUsers(url, page = 1, boolActiveUsers = true) {

    let urlParams = `page=${page}&boolActiveUsers=${boolActiveUsers}`; 
    try {
        const response = await fetch(`${url}?${urlParams}`);
        
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        };
        const result = await response.json();
        return result;
    } 
    catch (error) {
        console.error(error.message);
    }
};

/**
 * Función que arma HTML de los ítems de usuarios
 * a partir de la información de getUsers().  
 * @author ariel.teruel@unah.hn
 * @version 2.0
 * @date 2026/03/31
 * @since 2026/03/23
 */

const userPageGeneration = async (url, page = 1, boolActiveUsers = true) => {

    const userPageData = await getUsers(url, page, boolActiveUsers);
    let result = ``;

    for(let Elem of userPageData.data) {
        let state = Elem.state.toLowerCase(Elem.state);
        let userBox = 
        `
            <button class="list-group-item list-group-item-action">

                <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1" id="containerUserFullName">${Elem.first_name} ${Elem.middle_name} ${Elem.last_name} ${Elem.second_last}</h5>
                    <small>${Elem.email}</small>
                </div>

                <p class="mb-1">Tiene los roles: ${Elem.roles}</p>
                <small>Con <b>ID</b> <b id="containerIdUser">${Elem.id}</b> y estado "<b id="userStateN">${state}</b>"</small>

            </button>
        `

        result = result.concat(userBox);
    }

    return {
        "userPageHtml": result,
        "numberOfPages": userPageData.numberOfPages
    };
};

export {userPageGeneration};