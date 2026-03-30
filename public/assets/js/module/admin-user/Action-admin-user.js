import { renderErrorToast } from "../utils/ErrorToast.js";

let listOfOriginalRoles = [];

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
     * @version 1.0
     * @since 28/03/2026
     * @date 28/03/2026
     * 
     * @param {JSON} data JSON que contiene la información del usuario. Siendo esta información: id de usuario, nombre completo del usuario y los roles que posee. 
     * @param {HTMLElement} modal modal donde se va a mostrar la informacion del usuario que se esta modificando así como los roles que posee.
     * @returns {void} 
     */
    static processUser(data,modal){

        const titleUserModal = modal.querySelector('#titleUser');
        const idUserModal = modal.querySelector('#idUser');
        let inputBoxes = modal.querySelectorAll('.form-check');
        let inputRoles = modal.querySelectorAll('.role-checkbox');
              
        inputRoles.forEach(item => {
            item.checked = false;
        });

        titleUserModal.innerHTML = ``;
        idUserModal.innerHTML = ``;

        titleUserModal.innerHTML = `${data.full_name}`;
        idUserModal.innerHTML = `ID: ${data.id}`;

         // "Administrador,Revisor,gestor"
        let rolesUser = data.roles;
        //["Administrador","Revisor","gestor"]
        let roles = rolesUser.split(",");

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

        listOfOriginalRoles = [];

        inputRoles.forEach(item => {
            listOfOriginalRoles.push(item.checked);
        });

        ActionAdminUser.showModal(modal);
    }

    /**
     * Método que se encarga de hacer una peticion GET con el id del usuario para obtener el nombre, id y roles que posee el usuario
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 27/03/2026
     * @date 27/03/206
     * 
     * @param {HTMLElement} modal modal donde se va a mostrar la informacion del usuario que se esta modificando así como los roles que posee. 
     * @param {Event} event evento click que dio origen al llamado de la modal.
     * @returns {void}
     */
    static async changeModal(modal,event){
        const button = event.currentTarget;
        button.classList.add('disabled');

        modal._relatedButton = button;

        const idUser = button.querySelector('#containerIdUser');

        const idUserText = idUser.innerText;

        const apiURL = `/api/user-states/get/index.php/getUser/${idUserText}`;

        try {
            
            const response  = await fetch(apiURL,{
            method: 'GET'
            });

            if(response.ok){
                const result = await response.json();

                console.log(result);

                const data = result.data;

                ActionAdminUser.processUser(data,modal);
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
                id_user: idUser,
                roles: requestRolesValues
            };

            try{  
                const response = await fetch('/api/users/put/index.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if(response.ok){
                const result = await response.json();

                if(result.status){
                    
                    bootstrapRolesModal.hide();
                    bootstrapSuccessModal.show();

                    const parent = UserContainer.parentElement;
                    const apiUsers = UserContainer.getAttribute('data-api-url');

                    const newUserContainer = document.createElement('user-container');
                    newUserContainer.id = 'user-container';
                    newUserContainer.setAttribute('data-api-url',apiUsers);

                    parent.replaceChild(newUserContainer,UserContainer);

                    setTimeout(()=>{
                        bootstrapSuccessModal.hide();

                    },3000);
                }else{
                    renderErrorToast(result.message);
                }
            }

            
            }catch(error){
                renderErrorToast(error);
            }

        }

    }

    static async deactivateUser(){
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
                console.log(result);
            }

        } catch (error) {
            renderErrorToast(error);
        }

    }

}

export default ActionAdminUser;