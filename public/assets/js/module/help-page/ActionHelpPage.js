/**
 * Clase que se encarga de manejar las acciones que realice el usuario en la pagina para ayuda
 * @author cesarmarquez@unah.hn
 * @version 1.0
 * @since 10/03/2026
 * @date 10/03/2026
 */
class ActionHelpPage {
    
    /**
     * Método que permite crear un set de silabas a partir del texto que se le de, no se espera que venga con espacios el texto.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since /03/2026
     * @date /03/2026
     * @param {String} text 
     * @returns {Set<string>} bigrams  un conjunto de silabas a partir del texto que se obtenga AMOR-> AM-MO-OR
     */
    static getBiagrams(text){
        const bigrams = new Set();
        for (let i = 0; i < text.length - 1; i++) {
            bigrams.add(text[i] + text[i + 1]);
        }
        return bigrams;
    }

    /**
     * Método que se encarga de normalizar el texto que se obtenga para así normalizarlo y dejar un texto listo y preparado para crear un set.
     * Quitando máyusculas, sacando el acento de las palabras(á->a´), eliminando el acento y finalmente eliminando los espacios en blanco.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since /03/2026
     * @date /03/2026
     * @param {string} text el texto que se desea normalizar
     * @returns {String} El texto ya sin espacios, tildes,mayusculas.
     */
    static normalizer(text) {

        text = text.toLowerCase();
        text = text.normalize("NFD");
        text = text.replace(/[\u0300-\u036f]/g, "")
        text = text.replace(/\s+/g, '');
        return text;
    }

    /**
     * Método que se encargar de hacer la busqueda "difusa".
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since /03/2026
     * @date /03/2026
     * 
     * @param {String} query lo que desea encontrar el usuario en el texto.
     * @param {String} text texto en el cual se va a buscar lo que pida el usuario.
     * @returns {boolean} Devuelve true si la consulta del usuario coincide con el texto.
     * Devuelve true si la razón entre la cantidad de coincidencias que hay entre el query y el text y el tamaño de la query es mayor que 0.85
     * Devuelve falso si la query tiene menos de 2 caracteres  
     */
    static searcherFuzzy(query, text) {
        const q = ActionHelpPage.normalizer(query);
        const t = ActionHelpPage.normalizer(text);

        if (t.includes(q)) return true;
        if (q.length < 2) return false;


        const qBigrams = ActionHelpPage.getBiagrams(q);
        const tBigrams = ActionHelpPage.getBiagrams(t);

        let matches = 0;
        for (const bigram of qBigrams) {
            if (tBigrams.has(bigram)) matches++;
        }

        const ratio = matches / qBigrams.size;
        return ratio >= 0.85;
    }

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
     * @version 3.0
     * @since 15/03/2026
     * @date 30/03/2026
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
                const fullText = body.innerText;

                console.log(ActionHelpPage.searcherFuzzy(busqueda,fullText));

                if(ActionHelpPage.searcherFuzzy(busqueda,fullText)){
                    bsCollapse.show();

                    const regex = new RegExp(`(${busqueda})(?![^<]*>)`, 'gi');
                    btn.innerHTML = btn.innerHTML.replace(regex, '<span class="resaltado">$1</span>');
                    body.innerHTML = body.innerHTML.replace(regex, '<span class="resaltado">$1</span>');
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

    /**
     * Método que se encarga de borrar el texto que haya colocado el usuario en el buscador de palabras, asegurandose de
     * ocultar los acordeones que hayan quedado abiertos intentando buscar coincidencias.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 09/04/2026
     * @date 09/04/2026
     * @param {HTMLElement} inputT campo de texto que utiliza el usuario para buscar palabras o frases en las preguntas y respuestas en la pagina de ayuda. 
     * @param {HTMLElement[]} acordeonItems lista que almacena todos los elementos .accordion-item de la pagina. 
     * @param {Object} textsOriginalAccordion diccionario que almacena el contenido original de los .accordion-item para poder restaurarlo antes, despues y durante la busqueda de palabras.
     * @returns {void}
     */
    static eraseText(inputT,acordeonItems,textsOriginalAccordion){

        inputT.value = ``;

        acordeonItems.forEach(item=>{
            const btn = item.querySelector('.accordion-button');
            const body = item.querySelector('.accordion-body');
            const collapseEl = item.querySelector('.accordion-collapse');
            const id = collapseEl.id;

            btn.innerHTML = textsOriginalAccordion[id].btn;
            body.innerHTML = textsOriginalAccordion[id].body;

            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });

            bsCollapse.hide();

            setTimeout(()=>{
                collapseEl.classList.remove('show');
                btn.classList.add('collapsed');
                btn.setAttribute('aria-expanded', 'false');
            },500);

        });


    }

}

export default ActionHelpPage;