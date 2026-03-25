/**
 * Clase que representa un elemento de tipo riesgo que puede seleccionar el usuario.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/05
 * @date 2026/03/20
 */
class RiskTypeItem extends HTMLElement {
    
    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        const riskTypeItemId = this.getAttribute('data-risk-type-id');
        const riskTypeItemImage = this.getAttribute('data-risk-type-image');
        const riskTypeItemName = this.getAttribute('data-risk-type-name');
        const checkBoxInputName = this.getAttribute('data-checkbox-input-name');

        this.outerHTML = `
        <div class="risk-type-item-wrapper">
            <label class="risk-type-item d-block" for="risk-type-${riskTypeItemId}">
                <input id="risk-type-${riskTypeItemId}" class="check-input" type="checkbox" name="${checkBoxInputName}" value="${riskTypeItemId}" hidden>
                <div class="shadow-sm d-flex flex-column align-items-center justify-content-center rounded-2">
                    <div class="risk-type-img-container d-flex align-items-center justify-content-center">
                        <img class="rounded-2" src="${riskTypeItemImage}" alt="${riskTypeItemName}">
                    </div>
                </div>
            </label>
        </div>
        `;
    }
}

/**
 * Función que registra el elemento personalizado "risk-type-item".
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/05
 * @date 2026/03/05
 */
const registerRiskTypeItem = () => {
    
    customElements.define('risk-type-item', RiskTypeItem);
}

export { registerRiskTypeItem };