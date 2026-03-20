/**
 * Clase que se encarga de manejar las acciones que realice el usuario en la pagina para ayuda
 * @author cesarmarquez@unah.hn
 * @version 1.0
 * @since 10/03/2026
 * @date 10/03/2026
 */
class ActionHelpPage {
    
    /**
     * metodo que hace posible que una modal sea visible para el usuario.
     * 
     * @author jose.inestroza@unah.hn
     * @version 1.0
     * @since 15/03/2026
     * @date 15/03/2026
     * @param {HTMLElement} domModal modal que se le mostrara al usuario.
     * @returns {void} 
     */
    static showModal(domModal){
        const modal = new bootstrap.Modal(domModal);
        modal.show();
    }

    /**
     * metodo responsable de encontrar las coincidencias entre lo que solicita el usuario y el contenido de la pagina de ayuda
     * una vez encuentra las coincidencias decide sustituirlas para reincorporar el contenido con un aspecto mas llamativo para llamar la atención del usuario.
     * se encarga al mismo tiempo de ir abriendo los acordeones según las coincidencias que haya en las respuestas en las preguntas, así como también ir cerrandolas en caso contrario.
     * @author cesarmarquez@unah.hn
     * @version 2.0
     * @since 15/03/2026
     * @date 19/03/2026
     * @param {HTMLElement} input campo de texto que utiliza el usuario para buscar palabras o frases en las preguntas y respuestas en la pagina de ayuda. 
     * @param {HTMLElement[]} acordeonItems lista que almacena todos los elementos .accordion-item de la pagina. 
     * @param {Object} textsOriginalAccordion diccionario que almacena el contenido original de los .accordion-item para poder restaurarlo antes, despues y durante la busqueda de palabras.
     * @returns {void} 
     */
    static searcher(input, acordeonItems, textsOriginalAccordion){
        const busqueda = input.value.trim();
        
        acordeonItems.forEach(item => {
            const btn = item.querySelector('.accordion-button');
            const body = item.querySelector('.accordion-body');
            const collapseEl = item.querySelector('.accordion-collapse');
            const id = collapseEl.id;

            if (!textsOriginalAccordion[id]) {
                textsOriginalAccordion[id] = {
                    btn: btn.innerHTML,
                    body: body.innerHTML
                };
            }

            btn.innerHTML = textsOriginalAccordion[id].btn;
            body.innerHTML = textsOriginalAccordion[id].body;

            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });

            if (busqueda.length > 0) {
                const regex = new RegExp(`(${busqueda})(?![^<]*>)`, 'gi');
                
                const showAnswer = body.innerHTML.match(regex);

                if(showAnswer){
                    btn.innerHTML = btn.innerHTML.replace(regex, '<span class="resaltado">$1</span>');
                    body.innerHTML = body.innerHTML.replace(regex, '<span class="resaltado">$1</span>');
                    bsCollapse.show();
                }else{
                    bsCollapse.hide();
                }

            }else{
                bsCollapse.hide();

                setTimeout(()=>{
                    if (input.value.trim() === "") {
                    collapseEl.classList.remove('show');
                    btn.classList.add('collapsed');
                    btn.setAttribute('aria-expanded', 'false');
                    }
                },500);
            }
        });
    
    }



}

export default ActionHelpPage;