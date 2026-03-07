
/**
 * Clase que representa un toast de error personalizado.
 * @author jesus.zepeda@unah.hn,
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/01
 */
class ErrorToast extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es agregado al DOM.
     * Renderiza el toast de error con el mensaje proporcionado en el atributo "data-error-message".
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/01
     * @returns {void} No retorna ningún valor.
     */
    connectedCallback() {

        const errorMessage = this.getAttribute("data-error-message");
        this.outerHTML = `
<div class="toast-container position-absolute bottom-0 end-0 p-3">
    <div id="errorToast" class="toast text-bg-danger" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header">
            <strong class="me-auto">Atención!</strong>
            <small class="text-body-secondary">Justo ahora</small>
            <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
        <div class="toast-body">
            ${errorMessage}
        </div>
    </div>
</div>`;
    }
}

/**
 * Función que define el elemento personalizado "error-toast".
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/01
 * @date 2026/03/01
 * @returns {void} No retorna ningún valor.
 */
const registerErrorToast = () => {

    customElements.define("error-toast", ErrorToast);
}

/**
 * Función que renderiza un toast de error en la página con el mensaje proporcionado.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/01
 * @param {string} message El mensaje de error a mostrar en el toast.
 * @return {void} No retorna ningún valor.
 */
const renderErrorToast = (message) => {

    const customErrorToastElement = document.createElement("error-toast");
    customErrorToastElement.setAttribute("data-error-message", message);
    document.body.appendChild(customErrorToastElement);

    const errorToastElement = document.querySelector("#errorToast");

    const errorToast = new bootstrap.Toast(errorToastElement, {animation: true, autohide: true, delay: 4000});
    errorToastElement.addEventListener("hidden.bs.toast", () => {
        errorToastElement.remove();
    });
    errorToast.show();
}

export { registerErrorToast, renderErrorToast };