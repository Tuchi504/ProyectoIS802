import ActionLandingPage from "../landing-page/ActionLandingPage.js";
import FileSystemManager from "../utils/FileSystemManager.js";

//Controlador para abortar eventos al cambiar de vista y así evitar eventos duplicados
let controller = null;

/**
 * Función que monta la vista de la landing page.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 1.0
 * @since 2026/03/13
 * @date 2026/03/13
 * @param {HTMLElement} container Contenedor donde se montará la vista.
 */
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
            data-button-medical-id="buttonMedical"
            data-button-psych-id="buttonPsych"
            data-button-tecn-id="buttonTecn"
            data-image-tech-id="imgTech"
            data-text-tech-id="titleTech"
            data-description-tech-id="descriptionTech"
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

    const containerMembers= document.getElementById("containerMembers");

    const buttonMedical = document.getElementById("buttonMedical");
    const buttonPsych = document.getElementById("buttonPsych");
    const buttonTecn = document.getElementById("buttonTecn");
    const imgTech = document.getElementById("imgTech");
    const titleTech = document.getElementById("titleTech");
    const descriptionTech = document.getElementById("descriptionTech");

    let listButtons = document.querySelectorAll("button.w-100");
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

    if(buttonMedical){
    buttonMedical.addEventListener("click", (event) => {
        ActionLandingPage.updateTech(0,imgTech,titleTech,descriptionTech,listButtons,event);
    });
    }

    if(buttonPsych){
    buttonPsych.addEventListener("click", (event) => {
        ActionLandingPage.updateTech(1,imgTech,titleTech,descriptionTech,listButtons,event);
    });
    }

    if(buttonTecn){
    buttonTecn.addEventListener("click", (event) => {
        ActionLandingPage.updateTech(2,imgTech,titleTech,descriptionTech,listButtons,event);
    });
    }

    /* window.addEventListener("DOMContentLoaded", () => {
        if (containerMembers) {
            ActionLandingPage.start(containerMembers);
        }
    });*/

    ActionLandingPage.start(containerMembers);
}

/**
 * Función que limpia la vista de la landing page (aborta los eventos asociados a los elementos de la vista).
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 1.0
 * @since 2026/03/13
 * @date 2026/03/13
 */
const cleanView = () => {
    if (controller) {
        controller.abort();
        controller = null;
    }
}

export { mountView, cleanView };