import ActionHelpPage from "../help-page/ActionHelpPage.js";

let controller = null;

const mountView = async (container) => {
    controller = new AbortController();
    const { signal } = controller;

    container.innerHTML = `
        <help-page
            data-modal-video="modalVideo"
            data-search-word="inputSearch"
            data-button-modal="buttonModal"
            data-accordion-one="accordionOne"
            data-accordion-two="accordionTwo"
            data-accordion-three="accordionThree"
            data-accordion-four="accordionFour"
        ></help-page>
    `;
    
    await customElements.whenDefined('help-page');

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

    const buttonModal = document.getElementById('buttonModal');
    const modalVid = document.getElementById('modalVideo');
    const inputT = document.getElementById('inputSearch');

    if(inputT){
        if(acordeonItems){
           inputT.addEventListener("input",() => {
            ActionHelpPage.searcher(inputT,acordeonItems,textsOriginalAccordion);
           },{ signal }); 
        }
    }
    
    if(buttonModal){
        if(modalVid){
           buttonModal.addEventListener("click",() => {
            ActionHelpPage.showModal(modalVid);
           }, { signal }); 
        }
    }
    
}

const cleanView = () => {
    if (controller) {
        controller.abort();
        controller = null;
    }
}

export { mountView, cleanView }