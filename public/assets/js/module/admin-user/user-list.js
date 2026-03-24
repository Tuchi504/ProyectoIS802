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

    //const users = await getUsers(url);
    let result = ``;

    let users = [
        {first_name:"Jesús", middle_name:"Alberto", last_name:"Zepeda", second_last:"Zelaya",
        email:"jesus.zepeda@unah.hn",id:2, state:"Activo", roles:"1, 2, 4"}, 
        {first_name:"César", middle_name:"Daniel", last_name:"Hernández", second_last:"Márquez", 
        email:"cesar.marquez@unah.hn",id:3, state:"Inactivo", roles:"1, 3"},
        {first_name:"Ariel", middle_name:"Fernando", last_name:"Martínez", second_last:"Teruel", 
        email:"ariel.teruel@unah.hn",id:1, state:"Activo", roles: "2, 3"},
        {first_name:"Angel", middle_name:"Gabriel", last_name:"Blandín", second_last:"Mendoza", 
        email:"angel.blandin@unah.hn",id:4, state:"Activo", roles:"3,4"}];

    console.log(users);
    for(let Elem of users) {
        let state = Elem.state.toLowerCase(Elem.state);
        let userBox = 
        `
            <a href="" class="list-group-item list-group-item-action">

                <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">${Elem.first_name} ${Elem.middle_name} ${Elem.last_name} ${Elem.second_last}</h5>
                    <small>${Elem.email}</small>
                </div>

                <p class="mb-1">Tiene los roles: ${Elem.roles}</p>
                <small>Con <b>ID ${Elem.id}</b> y estado <${state}"</small>

            </a>
        `

        result = result.concat(userBox);
    }
    return result;
};

export {userListGeneration};

/* EJEMPLO DEL HTML DE USUARIO
                        <a href="" class="list-group-item list-group-item-action" aria-current="true">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 1</h5>
                                <small>hace 2 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small>And some small print.</small>

                        </a>
                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 2</h5>
                                <small class="text-body-secondary">hace 3 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>

                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 3</h5>
                                <small class="text-body-secondary">hace 4 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>

                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 4</h5>
                                <small class="text-body-secondary">hace 5 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>

                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 5</h5>
                                <small class="text-body-secondary">hace 1 año</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>
*/