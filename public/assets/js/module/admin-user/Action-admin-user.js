class ActionAdminUser {

    static showModal(domModal){
        const modal = new bootstrap.Modal(domModal);
        modal.show();
    }

    static changeModal(modal,event){
        const button = event.currentTarget;

        const idUser = button.querySelector('#containerIdUser');
        const nameUser = button.querySelector('#containerUserFullName');

        const idUserText = idUser.innerText;
        const nameUserText = nameUser.innerText;

        const titleUserModal = modal.querySelector('#titleUser');
        const idUserModal = modal.querySelector('#idUser');

        titleUserModal.innerHTML = ``;
        idUserModal.innerHTML = ``;

        titleUserModal.innerHTML = `${idUserText}`;
        idUserModal.innerHTML = `${nameUserText}`;

        ActionAdminUser.showModal(modal);

    }

}

export default ActionAdminUser;