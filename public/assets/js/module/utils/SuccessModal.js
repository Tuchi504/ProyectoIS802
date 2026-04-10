/**
 * Clase que representa una modal de éxito personalizado.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/08
 * @date 2026/03/08
 */
class SuccessModal extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        const successModalId = this.getAttribute("data-success-modal-id");
        const successModalTitle = this.getAttribute("data-success-modal-title");
        const successModalMessage = this.getAttribute("data-success-modal-message");
        const successModalIconId = this.getAttribute("data-success-modal-icon-id");

        this.outerHTML = `
<div class="modal fade" id="${successModalId}" tabindex="-1" aria-labelledby="successModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5" id="successModalLabel">${successModalTitle}</h1>
            </div>
            <div class="modal-body d-flex flex-column align-items-center">
                <i id="${successModalIconId}" class="bi bi-check-circle-fill"></i>
                <div class="alert alert-success" role="alert">
                    <p>${successModalMessage}</p>
                </div>
            </div>
        </div>
    </div>
</div>
        `;
    }
}

/**
 * Función que registra el elemento personalizado "success-modal".
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/08
 * @date 2026/03/08
 */
const registerSuccessModal = () => {

    customElements.define("success-modal", SuccessModal);
}

/**
 * Función que renderiza una modal de éxito con el título y mensaje proporcionados.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/08
 * @date 2026/03/08
 * @param {string} successModalTitle El título de la modal.
 * @param {string} successModalMessage El mensaje de la modal.
 */
const renderSuccessModal = (successModalTitle, successModalMessage) => {

    const customSuccessModalElement = document.createElement("success-modal");
    customSuccessModalElement.setAttribute("data-success-modal-id", "success-modal");
    customSuccessModalElement.setAttribute("data-success-modal-title", successModalTitle);
    customSuccessModalElement.setAttribute("data-success-modal-message", successModalMessage);
    customSuccessModalElement.setAttribute("data-success-modal-icon-id", "success-modal-icon");
    document.body.appendChild(customSuccessModalElement);

    const successModalElement = document.querySelector("#success-modal");

    const successModal = new bootstrap.Modal(successModalElement);
    successModalElement.addEventListener("hidden.bs.modal", () => {
        successModalElement.remove();
    });
    successModal.show();

    setTimeout(() => {
        successModal.hide();
    }, 3200);
}

export { registerSuccessModal, renderSuccessModal };