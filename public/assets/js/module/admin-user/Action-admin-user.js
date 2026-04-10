import { renderErrorToast } from "../utils/ErrorToast.js";

let listOfOriginalRoles = [];
let listOfOriginalPositions = [];
let listOfOriginalTypeMember = [];

/**
 * Clase que se encarga de manejar toda las acciones de actualización de roles, puestos de la comisión, desactivación de usuarios, etc.
 * @author cesarmarquez@unah.hn
 * @version 3.0
 * @since 27/03/2026
 * @date 1/04/2026
 */
class ActionAdminUser {

    /**
     * Metodo que se encarga de mostrar la modal que sea necesaria.
     * 
     * @author jose.inestroza@unah.edu.hn
     * 
     * @param {HTMLElement} domModal modal que se desea mostrar.
     * @returns {void} 
     */
    static showModal(domModal){
        const modal = bootstrap.Modal.getOrCreateInstance(domModal);
        modal.show();
    }


    /**
     * Método que se encarga de colocar en la modal de modificación de usuario, la información relacionada al mismo.
     * 
     * @author cesarmarque@unah.hn
     * @version 2.0
     * @since 28/03/2026
     * @date 1/04/2026
     * 
     * @param {HTMLElement} modalPositions modal donde se muestra los puestos de la comision y el tipo de miembro.
     * @param {JSON} data JSON que contiene la información del usuario. Siendo esta información: id de usuario, nombre completo del usuario y los roles que posee. 
     * @param {HTMLElement} modal modal donde se va a mostrar la informacion del usuario que se esta modificando así como los roles que posee.
     * @returns {void} 
     */
    static processUser(data,modal,modalPositions){

        const titleUserModal = modal.querySelector('#titleUser');
        const idUserModal = modal.querySelector('#idUser');
        let inputBoxes = modal.querySelectorAll('.form-check');
        let inputRoles = modal.querySelectorAll('.role-checkbox');

        const titleUserPositionsModal = modalPositions.querySelector('#titleUser');
        const idUserPositionsModal = modalPositions.querySelector('#idUser');

        const containerPositions = modalPositions.querySelector('#change-position-comission');
        const containerMemberTypes = modalPositions.querySelector('#change-member-type');

        let inputMemberTypes = containerMemberTypes.querySelectorAll('.membertype-checkbox');
        let inputBoxesMemberTypes = containerMemberTypes.querySelectorAll('.form-check');

        let inputPositions = containerPositions.querySelectorAll('.positions-checkbox');
        let inputBoxesPositions = containerPositions.querySelectorAll('.form-check');

        inputMemberTypes.forEach(item =>{
            item.checked = false;
        });

        inputPositions.forEach(item =>{
            item.checked = false;
        });    
        inputRoles.forEach(item => {
            item.checked = false;
        });

        titleUserModal.innerHTML = ``;
        idUserModal.innerHTML = ``;
        
        idUserPositionsModal.innerHTML = ``;
        titleUserPositionsModal.innerHTML = ``;

        titleUserModal.innerHTML = `${data.full_name}`;
        idUserModal.innerHTML = `ID: ${data.id}`;

        titleUserPositionsModal.innerHTML = `${data.full_name}`;
        idUserPositionsModal.innerHTML = `ID: ${data.id}`;

        let positionUser = data.position;
        let positionTypeUser = data.type_user;
         // "Administrador,Revisor,gestor"
        let rolesUser = data.roles;
        //["Administrador","Revisor","gestor"]
        let roles = rolesUser.split(",");

        inputBoxesPositions.forEach(item =>{
            let matchTwo = false;
            const inputBoxPosition = item.querySelector('.form-check-input');
            const textPosition = item.querySelector('.positionsName');
            const textPositionPure = textPosition.innerText;

            if(positionUser == textPositionPure){
                matchTwo = true;
            }

            inputBoxPosition.checked = matchTwo;
        });

        inputBoxes.forEach(item =>{
            let match = false;

            const inputBox = item.querySelector('.form-check-input');
            const textRole = item.querySelector('.rolesName');
            const textRolePure = textRole.innerText;

            roles.forEach(itemRoleName =>{
                if(textRolePure==itemRoleName){
                    match = true;
                }
            });

            inputBox.checked = match;

        });

        inputBoxesMemberTypes.forEach(item =>{

            let matchThree = false;

            const inputBoxMemberType = item.querySelector('.form-check-input');
            const textMemberType = item.querySelector('.membertypeName');
            const textMemberTypePure = textMemberType.innerText;
            
            if(positionTypeUser==textMemberTypePure){
                matchThree = true;
            }

            inputBoxMemberType.checked = matchThree;

        });

        listOfOriginalRoles = [];
        listOfOriginalPositions = [];
        listOfOriginalTypeMember = [];

        inputRoles.forEach(item => {
            listOfOriginalRoles.push(item.checked);
        });

        inputPositions.forEach(item => {
            listOfOriginalPositions.push(item.checked);
        })

        inputMemberTypes.forEach(item => {
            listOfOriginalTypeMember.push(item.checked);
        });

        ActionAdminUser.showModal(modal);
    }

    /**
     * Método que se encarga de hacer una peticion GET con el id del usuario para obtener el nombre, id y roles, puesto en la comision(si tiene) que posee el usuario
     * 
     * @author cesarmarquez@unah.hn
     * @version 2.0
     * @since 27/03/2026
     * @date 27/03/206
     * 
     * @param {HTMLElement} modalPositions modal donde se va a mostrar los puestos de la comision existentes.
     * @param {HTMLElement} modal modal donde se va a mostrar la informacion del usuario que se esta modificando así como los roles que posee. 
     * @param {Event} event evento click que dio origen al llamado de la modal.
     * @returns {void}
     */
    static async changeModal(modal,modalPositions,event){
        const button = event.currentTarget;
        button.classList.add('disabled');

        modal._relatedButton = button;

        const idUser = button.querySelector('#containerIdUser');

        const idUserText = idUser.innerText;
        console.log(idUserText);
        const apiURL = `/api/user-states/get/index.php/getUser/${idUserText}`;

        try {
            
            const response  = await fetch(apiURL,{
            method: 'GET'
            });

            if(response.ok){
                const result = await response.json();

                console.log(result);

                const data = result.data;
                console.log(data);

                ActionAdminUser.processUser(data,modal,modalPositions);

            }

        } catch (error) {
            console.error("Error en el backend", error);
            button.classList.remove('disabled');
        }

    }


    /**
     *  Método que se encarga de mandar los cambios en los roles que solicite el administrador de usuarios, asegurandose que antes de mandar la solicitud
     *  que en los roles esté seleccionado al menos un rol y que los roles que mande a cambiar no sean lo mismos que tenía originalmente.
     *  Asimismo se encarga de en caso de una modificación exitosa, volver a renderizar la lista de usuarios.
     * 
     * @author cesarmarquez@unah.hn
     * @version 2.0
     * @since 27/03/2026
     * @date 29/03/2026
     * 
     * @param {HTMLElement} modalRoles modal donde se muestra los roles y puestos que posee el usuario, asi como la forma de poder modificar esos roles y desactivarlo.
     * @param {HTMLElement} modalSuccess modal de exito que se muestra cuando la modificación de datos del usuario fue exitosa.
     * @param {HTMLElement} UserContainer contenedor donde se muestran los usuarios al cargar la pagina.
     * @returns {void} 
     */
    static async sendChanges(modalRoles,modalSuccess,UserContainer){

        const bootstrapRolesModal = bootstrap.Modal.getOrCreateInstance(modalRoles);
        const bootstrapSuccessModal = bootstrap.Modal.getOrCreateInstance(modalSuccess);

        const requestRolesValues = [];
        let flag = false;
        let flagcomparator;
        let listOfValues = []
        let counter = 0;

        const inputRoles = modalRoles.querySelectorAll('.role-checkbox');
        const idUserHtml = modalRoles.querySelector('#idUser');
        const idUserText = idUserHtml.innerText;

        const idUser = idUserText.replace('ID: ','');
              
        inputRoles.forEach(item => {
            listOfValues.push(item.checked);
        });

        for (let index = 0; index < listOfValues.length; index++) {
            let element = listOfValues[index];
            if(element==true){
                flag = true;
            }
        }

        do {
            if(listOfValues[counter]==listOfOriginalRoles[counter]){
                flagcomparator = true;
            }else{
                flagcomparator = false;
            }
            counter++;

        } while (flagcomparator==true && counter<5);

        if(flag == false){
            renderErrorToast("TIENE QUE HABER POR LO MENOS UN ROL MARCADO");
        }else if(flagcomparator){
            renderErrorToast("NO SE DETECTARON CAMBIOS. PARA PODER REALIZAR LA ACTUALIZACIÓN DEBEN HABER CAMBIOS");
        }else{
            const checkedRoles = modalRoles.querySelectorAll(".role-checkbox:checked");

            checkedRoles.forEach(item=>{
                requestRolesValues.push(item.value);
            });

            const data = {
                action: 'updateRoles',
                id_user: idUser,
                roles: requestRolesValues
            };

            try{  
                const response = await fetch('/api/users/put/index.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if(response.ok){
                const result = await response.json();

                if(result.status){
                    
                    bootstrapRolesModal.hide();
                    bootstrapSuccessModal.show();

                    let parent = UserContainer.parentElement;
                    let apiUsers = UserContainer.getAttribute('data-api-url');

                    let newUserContainer = document.createElement('user-container');
                    newUserContainer.id = 'user-container';
                    newUserContainer.setAttribute('data-api-url',apiUsers);

                    parent.replaceChild(newUserContainer,UserContainer);

                    setTimeout(()=>{
                        bootstrapSuccessModal.hide();

                        let listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');
                        let modalPositionsCycle = document.querySelector('#modifyUsersPosition');
                        let modalRolesCycle = document.querySelector('#modifyUsers');


                        if(listOfUsers){
                            listOfUsers.forEach(item =>{
                                item.addEventListener("click",(event)=>{
                                    ActionAdminUser.changeModal(modalRolesCycle,modalPositionsCycle,event);
                                });
                            });
                        }

                    },2000);
                }else{
                    renderErrorToast(result.message);
                }
            }

            
            }catch(error){
                renderErrorToast(error);
            }

        }

    }

    /**
     * Método que se encarga de manejar la desactivación de un usuario, no solo encargandose de esa acción, realizando
     * también encargandose de volver a renderizar el contenedor de usuarios mostrando ahora los nuevos usuarios activos.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 30/03/2026
     * @date 30/03/2026
     * 
     * @param {HTMLElement} UserContainer contenedor de la pagina "principal" donde se muestran los usuarios activos.
     * @param {HTMLElement} modalSuccess modal que se muestra cuando la transacción fue exitosa.
     * @param {HTMLElement} modalRoles modal donde se muestran los roles existentes para el usuario.
     * @param {HTMLElement} modalConfirmation modal que sirve como ultimo "click" para desactivar un usuario.
     * @returns {void}
     */
    static async deactivateUser(UserContainer,modalSuccess,modalRoles,modalConfirmation){
        const bootstrapConfirmationModal = bootstrap.Modal.getOrCreateInstance(modalConfirmation);
        const bootstrapRolesModal = bootstrap.Modal.getOrCreateInstance(modalRoles);
        const bootstrapSuccessModal = bootstrap.Modal.getOrCreateInstance(modalSuccess);

        const idUserBox = document.querySelector('#idUser');

        const idUserStr = idUserBox.innerText;
        const idUser = idUserStr.replace('ID: ','');
        const apiDeleteURL = `/api/users/delete/index.php/deleteUser/${idUser}`;

        try {
            const response = await fetch(apiDeleteURL,{
                method: "DELETE"
            });

            if(response.ok){
                const result = await response.json();
                
                if(result.status){

                    bootstrapRolesModal.hide();
                    bootstrapConfirmationModal.hide();
                    bootstrapSuccessModal.show();

                    let parent = UserContainer.parentElement;
                    let apiUsers = UserContainer.getAttribute('data-api-url');

                    let newUserContainer = document.createElement('user-container');
                    newUserContainer.id = 'user-container';
                    newUserContainer.setAttribute('data-api-url',apiUsers);
                    parent.replaceChild(newUserContainer,UserContainer);

                    setTimeout(()=>{
                        bootstrapSuccessModal.hide();

                        let listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');
                        let modalRolesCycle = document.getElementById('modifyUsers');
                        let modalPositionsCycle = document.querySelector('#modifyUsersPosition');

                        if(listOfUsers){
                            listOfUsers.forEach(item =>{
                                item.addEventListener("click",(event)=>{
                                    ActionAdminUser.changeModal(modalRolesCycle,modalPositionsCycle,event);
                                });
                            });
                        }

                    },2000);
                }else{
                    renderErrorToast(result.message);
                }


            }

        } catch (error) {
            renderErrorToast(error);
        }

    }

    /**
     * Método que se encarga de modificar el puesto en la comision de un usuario así como el tiempo de miembro que este tenga.
     * Asímismo, se encarga de renderizar el contenedor de los usuarios activos, y validar que los campos que seleccione el usuario sean los adecuados.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 30/03/2026
     * @date 30/03/2026
     * 
     * @param {HTMLElement} UserContainer contenedor de la pagina "principal" donde se muestran los usuarios activos.
     * @param {HTMLElement} modalRoles modal donde se muestran los roles existentes para el usuario.
     * @param {HTMLElement} modalPositions modal donde se muestran los puestos de la comision existentes así como los tipos de miembros de la comisión existentes. 
     * @param {HTMLElement} modalSuccess modal que se muestra cuando la transacción fue exitosa.
     * @returns {void} 
     */
    static async sendChangeInPosition(modalPositions,modalSuccess,modalRoles,UserContainer){

        const bootstrapRolesModal = bootstrap.Modal.getOrCreateInstance(modalRoles);
        const bootstrapSuccessModal = bootstrap.Modal.getOrCreateInstance(modalSuccess);
        const bootstrapPositionsModal = bootstrap.Modal.getOrCreateInstance(modalPositions);

        const requestPositionValues=[];        
    
        const containerPositions = modalPositions.querySelector('#change-position-comission');
        const containerMemberTypes = modalPositions.querySelector('#change-member-type');

        const inputPositions = containerPositions.querySelectorAll('.position-checkbox');
        const inputMemberTypes = containerMemberTypes.querySelectorAll('.membertype-checkbox');

        const idUserHtml = modalPositions.querySelector('#idUser');
        const idUserText = idUserHtml.innerText;
        const idUser = idUserText.replace('ID: ','');

        let listOfValues = [];
        let listOfValuesMembers = [];
        let flag = false;
        let flagMember = false;
        let countertrue = 0;
        let countertruetwo = 0;
        let flagcomparatorP;
        let counter = 0;
        let finalflag;

        inputPositions.forEach(item => {
            listOfValues.push(item.checked);
        });

        inputMemberTypes.forEach(item =>{
            listOfValuesMembers.push(item.checked);
        });
        
        //Verifica que no haya un checkbox vacio en los puestos
        for (let index = 0; index < listOfValues.length; index++) {
            let element = listOfValues[index];
            if(element==true){
                flag = true;
                countertrue++;
            }
        }
        //Verifica que no haya un checkbox vacio en los tipos de miembros
        for (let index = 0; index < listOfValuesMembers.length; index++) {
            let element = listOfValuesMembers[index];
            if(element==true){
                flagMember = true;
                countertruetwo++;
            }
        }

        do {
            if(listOfValues[counter]==listOfOriginalPositions[counter]){
                flagcomparatorP = true;
            }else{
                flagcomparatorP = false;
            }
            counter++;

        } while (flagcomparatorP==true && counter<6);

        if(flagcomparatorP){
            if(listOfOriginalTypeMember[0]==listOfValuesMembers[0] && listOfOriginalTypeMember[1]==listOfValuesMembers[1]){
                finalflag = true;
            }else{
                finalflag = false;
            }
        }else{
            finalflag = false;
        }

        if(flag == false || flagMember == false){   
            renderErrorToast("TIENE QUE HABER UN PUESTO Y EL TIPO DE MIEMBRO MARCADO");
        }else if(countertrue>1 || countertruetwo>1){
            renderErrorToast("TIENE QUE HABER SOLO UN PUESTO Y UN TIEMPO DE MIEMBRO MARCADO")
        }else if(flagcomparatorP){
            renderErrorToast("ESTA MANTENIENDO LOS MISMOS VALORES, DEBE CAMBIARLOS");
        }else{
            const checkedPositions = containerPositions.querySelectorAll('.position-checkbox:checked');
            const checkedMemberType = containerMemberTypes.querySelectorAll('.membertype-checkbox:checked')

            const position = checkedPositions[0].value;
            const membertype = checkedMemberType[0].value;

            const data = {
                action: 'updatePositions',
                id_user: idUser,
                position_id: position,
                membertype_id: membertype
            }

            console.log(data);
            console.log(JSON.stringify(data));

            try {
                
                const response = await fetch('/api/users/put/index.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
                });

                if(response.ok){

                    const result = await response.json();

                    if(result.status){

                        bootstrapRolesModal.hide();
                        bootstrapPositionsModal.hide();
                        bootstrapSuccessModal.show();

                        let parent = UserContainer.parentElement;
                        let apiUsers = UserContainer.getAttribute('data-api-url');

                        let newUserContainer = document.createElement('user-container');
                        newUserContainer.id = 'user-container';
                        newUserContainer.setAttribute('data-api-url',apiUsers);
                        parent.replaceChild(newUserContainer,UserContainer);

                        setTimeout(()=>{
                            bootstrapSuccessModal.hide();

                            let listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');
                            let modalRolesCycle = document.getElementById('modifyUsers');
                            let modalPositionsCycle = document.querySelector('#modifyUsersPosition');

                            if(listOfUsers){
                                listOfUsers.forEach(item =>{
                                    item.addEventListener("click",(event)=>{
                                        ActionAdminUser.changeModal(modalRolesCycle,modalPositionsCycle,event);
                                    });
                                });
                            }

                        },2000);


                    }else{
                        renderErrorToast(result.message);
                    }

                }


            } catch (error) {
                renderErrorToast(error);
            }

        }
    }

    /**
     * Método que se encarga de modificar la modal de forma que se muestre en la misma a quien se está modificando el estado.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 08/04/2026
     * @date 08/04/2026
     * 
     * @param {HTMLElement} modal modal donde se va a mostrar la opción de reactivar usuario junto al nombre e ID del mismo. 
     * @param {*} event evento click
     */
    static changeDeactivateUser(modal,event){
        const bootstrapModalChangeDeactivateUser = bootstrap.Modal.getOrCreateInstance(modal);

        const button = event.currentTarget;
        button.classList.add('disabled');

        modal._relatedButton = button;

        const idUser = button.querySelector('#containerIdUser');
        const nameUser = button.querySelector('#containerUserFullName');

        const idUserText = idUser.innerText;
        const nameUserText = nameUser.innerText;

        const modalUserId = modal.querySelector('#idUser');
        const modalUserName = modal.querySelector('#titleUser');

        modalUserId.innerHTML = idUserText;
        modalUserName.innerHTML = nameUserText;

        ActionAdminUser.showModal(modal);

    }
    /**
     * Método que se encarga de realizar la petición para que se actualice el estado del usuario.
     * Asímismo, se encarga de volver a renderizar el contenedor de los usuarios.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 08/04/2026
     * @date 08/04/2026
     * 
     * @param {HTMLElement} modalChangeDeactivateUser modal donde se va a mostrar la opción de reactivar usuario junto al nombre e ID del mismo. 
     * @param {HTMLElement} modalSuccess modal que se muestra cuando la transacción fue exitosa.
     * @param {HTMLElement} UserContainer contenedor de la pagina "principal" donde se muestran los usuarios activos e inactivos.
     */
    static async sendReactivateUser(modalChangeDeactivateUser,modalSuccess,UserContainer){
        const bootstrapModalChangeDeactivateUser = bootstrap.Modal.getOrCreateInstance(modalChangeDeactivateUser);
        const bootstrapSuccessModal = bootstrap.Modal.getOrCreateInstance(modalSuccess);


        const idUserHtml = modalChangeDeactivateUser.querySelector('#idUser');
        const idUserText = idUserHtml.innerText;

        const data = {
                action: 'reactivate_user',
                id_user: idUserText,
        };

        try{  
                const response = await fetch('/api/users/put/index.php', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if(response.ok){
                const result = await response.json();

                if(result.status){
                    
                    bootstrapModalChangeDeactivateUser.hide();
                    bootstrapSuccessModal.show();

                    let parent = UserContainer.parentElement;
                    let apiUsers = UserContainer.getAttribute('data-api-url');

                    let newUserContainer = document.createElement('user-container');
                    newUserContainer.id = 'user-container';
                    newUserContainer.setAttribute('data-api-url',apiUsers);

                    parent.replaceChild(newUserContainer,UserContainer);

                    setTimeout(()=>{
                        bootstrapSuccessModal.hide();

                        let listOfUsers = document.querySelectorAll('button.list-group-item.list-group-item-action');
                        let modalPositionsCycle = document.querySelector('#modifyUsersPosition');
                        let modalRolesCycle = document.querySelector('#modifyUsers');


                        if(listOfUsers){
                            listOfUsers.forEach(item =>{
                                let state = item.querySelector("#userStateN");
                                let textState = state.innerText;

                                if(textState=="activo"){
                                    item.addEventListener("click",(event)=>{
                                        ActionAdminUser.changeModal(modalRolesCycle,modalPositionsCycle,event);
                                    });
                                }else{
                                    item.addEventListener("click",(event)=>{
                                        ActionAdminUser.changeDeactivateUser(modalChangeDeactivateUser,event);
                                    });
                                }
                            });
                        }
                    },2000);
                }else{
                    renderErrorToast(result.message);
                }
            }

            
            }catch(error){
                renderErrorToast(error);
            }

    }

}

export default ActionAdminUser;