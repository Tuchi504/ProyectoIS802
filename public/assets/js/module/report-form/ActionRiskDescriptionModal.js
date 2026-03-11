import ReportValidator from "./ReportValidator.js";

/**
 * Clase que representa las acciones que se pueden realizar con la modal de descripción del riesgo.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/08
 * @date 2026/03/08
 */
class ActionRiskDescriptionModal {

    /**
     * Método que muestra la modal de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModal Elemento del DOM que representa la modal de descripción del riesgo.
     */
    static showModal(riskDescriptionModal) {
        const modal = new bootstrap.Modal(riskDescriptionModal);
        modal.show();
    }

    /**
     * Método que oculta la modal de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModal Elemento del DOM que representa la modal de descripción del riesgo.
     * @param {HTMLTextAreaElement} riskDescriptionModalTextarea Elemento del DOM que representa el textarea de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModalCharacterCount Elemento del DOM que representa el contador de caracteres del textarea de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionPreview Elemento del DOM que representa la vista previa de la descripción del riesgo.
     * @param {MouseEvent} event Evento del mouse (click) que se dispara cuando el usuario da click sobre el botón de "Cancelar".
     */
    static hideModal(riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionModalCharacterCount, riskDescriptionPreview, event) {
        riskDescriptionModalTextarea.value = "";
        riskDescriptionModalCharacterCount.innerText = "";
        riskDescriptionPreview.innerText = "";
        riskDescriptionModalTextarea.classList.remove("is-invalid");
        const modal = bootstrap.Modal.getInstance(riskDescriptionModal);
        modal.hide();
    }

    /**
     * Método que guarda la descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModal Elemento del DOM que representa la modal de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModalTextarea Elemento del DOM que representa el textarea de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionPreview Elemento del DOM que representa la vista previa de la descripción del riesgo.
     * @param {MouseEvent} event Evento del mouse (click) que se dispara cuando el usuario da click sobre el botón de "Guardar".
     */
    static saveDescription(riskDescriptionModal, riskDescriptionModalTextarea, riskDescriptionPreview, event) {
        const modal = bootstrap.Modal.getInstance(riskDescriptionModal);
        const description = riskDescriptionModalTextarea.value;
        if (description !== "") {
            riskDescriptionPreview.innerText = description.substring(0, 65) + "...";
        }
        modal.hide();
    }

    /**
     * Método que actualiza el contador de caracteres del textarea de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModalCharacterCount Elemento del DOM que representa el contador de caracteres del textarea de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModalSaveButton Elemento del DOM que representa el botón de "Guardar".
     * @param {Event} event Evento que se dispara cuando el usuario escribe en el textarea de descripción del riesgo.
     */
    static updateCharacterCount(riskDescriptionModalCharacterCount, riskDescriptionModalSaveButton, event) {
        const maxLength = 255;
        const currentLength = event.target.value.length;
        ActionRiskDescriptionModal.validateHTMLTags(event.target, riskDescriptionModalSaveButton);
        if (currentLength > maxLength) {
            event.target.value = event.target.value.slice(0, maxLength);
            return;
        }
        riskDescriptionModalCharacterCount.innerText = `${currentLength}/${maxLength}`;
    }

    /**
     * Método que valida que el texto del textarea de descripción del riesgo no contenga HTML.
     * @param {HTMLTextAreaElement} riskDescriptionModalTextarea Elemento del DOM que representa el textarea de descripción del riesgo.
     * @param {HTMLElement} riskDescriptionModalSaveButton Elemento del DOM que representa el botón de "Guardar".
     */
    static validateHTMLTags(riskDescriptionModalTextarea, riskDescriptionModalSaveButton) {

        const description = riskDescriptionModalTextarea.value;

        if (ReportValidator.html_format(description)) {
            riskDescriptionModalTextarea.classList.add("is-invalid");
            riskDescriptionModalSaveButton.disabled = true;
            return;
        }
        riskDescriptionModalTextarea.classList.remove("is-invalid");
        riskDescriptionModalSaveButton.disabled = false;
    }
}

export default ActionRiskDescriptionModal;