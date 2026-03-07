
class RiskTypeItem extends HTMLElement {
    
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

const registerRiskTypeItem = () => {
    
    customElements.define('risk-type-item', RiskTypeItem);
}

export { registerRiskTypeItem };