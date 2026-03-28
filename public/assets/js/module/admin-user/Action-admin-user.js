class ActionAdminUser {

    static showModal(domModal){
        const modal = new bootstrap.Modal(domModal);
        modal.show();
    }

    static processUser(data,modal){

        const titleUserModal = modal.querySelector('#titleUser');
        const idUserModal = modal.querySelector('#idUser');
        const inputBoxes = modal.querySelectorAll('.form-check');
        const inputRoles = modal.querySelectorAll('.role-checkbox');
              
        inputRoles.forEach(item => {
            item.checked = false;
        });

        titleUserModal.innerHTML = ``;
        idUserModal.innerHTML = ``;

        titleUserModal.innerHTML = `${data.full_name}`;
        idUserModal.innerHTML = `ID: ${data.id}`;

         // "Administrador,Revisor,gestor"
        const rolesUser = data.roles;
        //["Administrador","Revisor","gestor"]
        const roles = rolesUser.split(",");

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

        ActionAdminUser.showModal(modal);
    }

    static async changeModal(modal,event){
        const button = event.currentTarget;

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
        }

    }

}

export default ActionAdminUser;