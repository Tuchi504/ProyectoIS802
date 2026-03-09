/**
 * Clase que representa un elemento de tipo riesgo que puede seleccionar el usuario.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/05
 * @date 2026/03/05
 */
class RiskTypeItem extends HTMLElement {
    
    /**
     * Método que se ejecuta cuando el elemento es insertado en el DOM.
     */
    connectedCallback() {

        const riskTypeItemId = this.getAttribute('data-risk-type-id');
        const riskTypeItemImage = this.getAttribute('data-risk-type-image');
        const riskTypeItemName = this.getAttribute('data-risk-type-name');
        const radioInputName = this.getAttribute('data-radio-input-name');

        this.outerHTML = `
        <div class="text-center py-1 col-3 col-sm-2 col-md-2 col-lg-2 col-xl-2 col-xxl-1">
            <label class="risk-type-item" for="risk-type-${riskTypeItemId}">
                <input id="risk-type-${riskTypeItemId}" class="radio-input" type="radio" name="${radioInputName}" value="${riskTypeItemId}" hidden>
                <div class="shadow-sm d-flex flex-column align-items-center justify-content-center">
                    <img class="rounded-2" src="${riskTypeItemImage}" alt="${riskTypeItemName}">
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