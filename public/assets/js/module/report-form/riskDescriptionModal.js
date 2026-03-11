
/**
 * Clase que representa una ventana modal para que el empleado ingrese la descripción del riesgo reportado.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/08
 * @date 2026/03/08
 */
class RiskDescriptionModal extends HTMLElement {

    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        const riskDescriptionModalId = this.getAttribute('data-risk-description-modal-id');
        const riskDescriptionModalTextareaId = this.getAttribute('data-risk-description-modal-textarea-id');
        const riskDescriptionModalCharacterCountId = this.getAttribute('data-risk-description-modal-character-count-id');
        const riskDescriptionModalCloseButtonId = this.getAttribute('data-risk-description-modal-close-button-id');
        const riskDescriptionModalSaveButtonId = this.getAttribute('data-risk-description-modal-save-button-id');

        this.outerHTML = `
<div class="modal fade" id="${riskDescriptionModalId}" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="riskDescriptionModalLabel">Descripción del riesgo</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <p>Descripción del riesgo</p>
                <textarea class="form-control" id="${riskDescriptionModalTextareaId}" rows="3"></textarea>
                <p id="${riskDescriptionModalCharacterCountId}" class="form-text"></p>
            </div>
            <div class="modal-footer">
                <button id="${riskDescriptionModalCloseButtonId}" type="button" class="btn btn-secondary">Cancelar</button>
                <button id="${riskDescriptionModalSaveButtonId}" type="button" class="btn btn-primary">Guardar</button>
            </div>
        </div>
    </div>
</div>
        `;
    }
}

/**
 * Método que registra el elemento personalizado RiskDescriptionModal en el DOM.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/08
 * @date 2026/03/08
 * @returns {Array} Array con los elementos del DOM relacionados con el RiskDescriptionModal.
 */
const registerRiskDescriptionModal = () => {

    customElements.define("risk-description-modal", RiskDescriptionModal);

    const riskDescriptionModal = document.querySelector("#risk-description-modal");
    const riskDescriptionModalTextarea = document.querySelector("#risk-description-modal-textarea");
    const riskDescriptionModalCharacterCount = document.querySelector("#risk-description-modal-character-count");
    const riskDescriptionModalCloseButton = document.querySelector("#risk-description-modal-close-button");
    const riskDescriptionModalSaveButton = document.querySelector("#risk-description-modal-save-button");

    return [riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionModalCharacterCount, riskDescriptionModalCloseButton, riskDescriptionModalSaveButton];
}

export { registerRiskDescriptionModal, RiskDescriptionModal };