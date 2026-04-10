import ActionHelpPage from "../help-page/ActionHelpPage.js";

//Controlador para abortar eventos al cambiar de vista y así evitar eventos duplicados
let controller = null;

/**
 * Función que monta la vista de la página de ayuda.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 2.0
 * @since 2026/03/13
 * @date 2026/03/15
 * @param {HTMLElement} container Contenedor donde se montará la vista.
 */
const mountView = async (container) => {
    controller = new AbortController();
    //Se obtiene la señal del controlador para poder abortar los eventos.
    const { signal } = controller;

    container.innerHTML = `
        <help-page
            data-search-word="inputSearch"
            data-accordion-one="accordionOne"
            data-accordion-two="accordionTwo"
            data-accordion-three="accordionThree"
            data-accordion-four="accordionFour"
        ></help-page>
    `;
    
    //Se espera a que el custom element se defina.
    await customElements.whenDefined('help-page');
    let eraseButton = document.getElementById('eraserButton');

    let textsOriginalAccordion = {};
    let acordeonItems = document.querySelectorAll('.accordion-item');

    if(acordeonItems){
        acordeonItems.forEach(item =>{
        const id = item.querySelector('.accordion-collapse').id;

        textsOriginalAccordion[id] = {
            btn: item.querySelector('.accordion-button').innerHTML,
            body : item.querySelector('.accordion-body').innerHTML
        }
        });
    }
    
    const inputT = document.getElementById('inputSearch');

    if(inputT){
        if(acordeonItems){
           inputT.addEventListener("input",() => {
                setTimeout(()=>{
                    ActionHelpPage.searcher(inputT,acordeonItems,textsOriginalAccordion);
                },500);
           },{ signal }); 
        }
    }

    if(eraseButton){
        eraseButton.addEventListener("click",()=>{
            ActionHelpPage.eraseText(inputT,acordeonItems,textsOriginalAccordion);
        });
    }
    
}

/**
 * Función que limpia la vista de la página de ayuda (aborta los eventos asociados a los elementos de la vista).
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

export { mountView, cleanView }