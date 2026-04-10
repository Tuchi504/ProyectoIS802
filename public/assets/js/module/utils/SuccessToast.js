/**
 * Clase que representa un toast de éxito personalizado.
 * Se basa en, y es casi idéntico a, el toast de error, y se piensa refactorizar en el futuro.
 * @author ariel.teruel@unah.hn, jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/30
 * @date 2026/03/30
 */
class SuccessToast extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es agregado al DOM.
     * @author ariel.teruel@unah.hn, jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/30
     * @date 2026/03/30
     * @returns {void} No retorna ningún valor.
     */
    connectedCallback() {

        const successMessage = this.getAttribute("data-success-message");
        this.outerHTML = `
            <div class="toast-container position-absolute bottom-0 end-0 p-3">
                <div id="successToast" class="toast text-bg-success" role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="toast-header">
                        <strong class="me-auto">¡Éxito!</strong>
                        <small class="text-body-secondary">Justo ahora</small>
                        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                    </div>
                    <div class="toast-body">
                        ${successMessage}
                    </div>
                </div>
            </div>`;
    }
}

/**
 * Función que define el elemento personalizado "success-toast".
 * @author ariel.teruel@unah.hn, jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/30
 * @date 2026/03/30
 * @returns {void} No retorna ningún valor.
 */
const registerSuccessToast = () => {

    customElements.define("success-toast", SuccessToast);
}

/**
 * Función que renderiza un toast de éxito en la página con el mensaje proporcionado.
 * @author ariel.teruel@unah.hn, jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/30
 * @date 2026/03/30
 * @param {string} message El mensaje a mostrar en el toast.
 * @return {void} No retorna ningún valor.
 */
const renderSuccessToast = (message) => {

    const customSuccessToastElement = document.createElement("success-toast");
    customSuccessToastElement.setAttribute("data-success-message", message);
    document.body.appendChild(customSuccessToastElement);

    const successToastElement = document.querySelector("#successToast");

    const successToast = new bootstrap.Toast(successToastElement, {animation: true, autohide: true, delay: 4000});
    successToastElement.addEventListener("hidden.bs.toast", () => {
        successToastElement.remove();
    });
    successToast.show();
}

export { registerSuccessToast, renderSuccessToast };