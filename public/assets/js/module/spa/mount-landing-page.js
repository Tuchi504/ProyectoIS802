import ActionLandingPage from "../landing-page/ActionLandingPage.js";

let controller = null;

const mountView = async (container) => {
    controller = new AbortController();
    const { signal } = controller;
    
    container.innerHTML = `
        <landing-page
            data-image-previous-id="imgPREV"
            data-image-next-id="imgNEXT"
            data-image-central-id="imgRisk"
            data-button-prev-id="buttonPrev"
            data-button-next-id="buttonNext"
            data-text-title-risk-id="titleRisk"
            data-text-description-risk-id="descriptionRisk"
        ></landing-page>
    `;

    await customElements.whenDefined('landing-page');

    const imgRisk = document.getElementById("imgRisk");
    const imgPrev = document.getElementById("imgPREV");
    const imgNXT = document.getElementById("imgNEXT");
    const titleRisk = document.getElementById("titleRisk");
    const descriptionRisk = document.getElementById("descriptionRisk");
    const buttonNxt = document.getElementById("buttonNext");
    const buttonPrev = document.getElementById("buttonPrev");

    let aIndex = 0;

    if (buttonNxt) {
        buttonNxt.addEventListener("click", () => {
            let direction = 'next';
            aIndex++;
            if(aIndex>6){
                aIndex = 0;
            }
            ActionLandingPage.showRisks(imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,aIndex,direction);
        }, { signal });
    }

    if (buttonPrev) {
        buttonPrev.addEventListener("click", () => {
            let direction = 'prev';
            aIndex--;
            if(aIndex<0){
                aIndex = 6;
            }
            ActionLandingPage.showRisks(imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,aIndex,direction);
        }, { signal });
    }
}

const cleanView = () => {
    if (controller) {
        controller.abort();
        controller = null;
    }
}

export { mountView, cleanView };