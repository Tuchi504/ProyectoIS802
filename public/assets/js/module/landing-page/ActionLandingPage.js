//Arreglo de datos que contiene la informacion de los tipos de medidas preventivas
const techs = [
 {
    title: "Medidas preventivas medicas",
    description: "Uso de equipo de protección personal(EPP), la capacitación continua, el orden o limpieza de las areas y los protocolos de bioseguridad como el lavado de manos y manejo de residuos.",
    image: "assets/img/landing-page/medida-medica.webp"
},
 {
    title: "Medidas preventivas psicológicas",
    description: "Evaluación de riesgos psicosociales(estrés,carga mental) fomento de una cultura de seguridad, comunicación clara, capacitación en manejo de emociones y pausas activas para evitar fatiga cognitiva.",
    image: "assets/img/landing-page/medida-psicologica.webp"
},
 {
    title: "Medidas preventivas tecnicas",
    description: "Enfocadas en eliminar o controlar peligros en la fuente mediante ingeniería, mantenimiento y diseño seguro. Incluye también la instalacion de protecciones en maquinaria, sistemas de ventilación, señalización, ergonomía del puesto y el uso de equipos de protección individual.",
    image: "assets/img/landing-page/medida-tecnica.webp"
}, 
];

//Arreglo de datos donde se aloja la información de los tipos de riesgos ocupacionales.
const risks = [
{
    title: "Riesgo locativo",
    description: "Riesgos inherentes a las instalaciones físicas del sitio de trabajo, pudiendo ser pisos,techos,ventanas,puertas, ventilacion,etc.",
    image: "assets/img/landing-page/risk_local.webp"
},
{
    title: "Riesgo mecánico",
    description: "Variedad de elementos que pueden convertirse en factores de riesgo cuyos elementos son todos aquellos instrumentos que permiten realizar el trabajo de forma eficiente como herramientas o maquinas",
    image: "assets/img/landing-page/risk_mecanical.webp"
},
{
    title: "Riesgo por incendio",
    description: "Los incendios pueden provocar graves consecuencias, incluyendo destrucción de infraestructura, perdida de equipos, vidas humanas y daños económicos",
    image: "assets/img/landing-page/risk_fire.webp"
},
{
    title: "Riesgos químicos",
    description: "Factor de gran importancia en la higiene industrial, porque puede afectar la salud a nivel local o sistemico segun sea la sustancia",
    image: "assets/img/landing-page/risk_quimical.webp"
},
{
    title: "Riesgos por ruido",
    description: "Exposición a niveles excesivos y prolongados de ruido que pueden perjudicar la salud humana",
    image: "assets/img/landing-page/risk_sound.webp"
},
{
    title: "Riesgos por iluminación",
    description: "Toda eventualidad que surge en el ambito laboral por la cantidad de luminosidad(carencia, exceso) o por sus defectos(centelleo,deslumbramiento,contrastes inadecuados).",
    image: "assets/img/landing-page/risk_light.webp"
},
{
    title: "Riesgos ergonómico",
    description: "Factor de gran importancia en la higiene industrial, porque puede afectar la salud a nivel local o sistemico segun sea la sustancia",
    image: "assets/img/landing-page/risk_ergonomic.webp"
}
];
/**
 * Clase que se encarga de todas las animaciones, interacciones del usuario que se llevan a cabo en la landing page.
 * @author cesarmarquez@unah.hn
 * @version 1.0
 * @since 10/03/2026
 * @date 10/03/2026
 */
class ActionLandingPage {

    /**
     * método responsable de agarrar la interacción del usuario con los tipos de riesgos ocupacionales
     * logrando que si se efectuan clicks en los botones para ir adelante o atrás se logre cambiar dinamicamente
     * el contenido del tipo de riesgo en cuestión.
     * asimismo, participa en el proceso necesario para agregarle animaciones a los cambios de riesgos ocupacionales. 
     *
     * @author cesarmarquez@unah.hn
     * @version 2.0
     * @since 10/03/2026
     * @date 21/03/2026
     * @param {HTMLElement} imageR imagen central actual de un riesgo ocupacional
     * @param {HTMLElement} imagePrev imagen de riesgo ocupacional anterior a la imagen central actual.
     * @param {HTMLElement} imageNext imagen de riesgo ocupacional posterior a la imagen central actual.
     * @param {HTMLElement} titleRisk titulo del riesgo ocupacional que se está mostrando.
     * @param {HTMLElement} descriptionRisk descripción del riesgo ocupacional que se está mostrando.
     * @param {String} direction cadena que representa la acción del usuario al querer visualizar los tipos de riesgos ocupacionales.
     * @param {Number} aIndex
     * @returns {void} 
     */
    static showRisks(imageR,imagePrev,imageNext,titleRisk,descriptionRisk,aIndex,direction) {

        if(aIndex==0){
            let  data = risks[aIndex];
            let  dataNxt = risks[1];
            let  dataPrev = risks[6];
            
            titleRisk.textContent = data.title;
            descriptionRisk.textContent = data.description;

            descriptionRisk.classList.add(direction === 'next'?'go-right':'go-left')
            titleRisk.classList.add(direction === 'next'?'go-right':'go-left');
            imageR.classList.add(direction === 'next'?'slide-out-left':'slide-out-right');

            setTimeout(() => {

                imageR.src = data.image;
                imagePrev.src = dataPrev.image;
                imageNext.src = dataNxt.image;

                descriptionRisk.classList.remove('go-left','go-right')
                descriptionRisk.classList.add(direction === 'next'?'go-right':'go-left')

                titleRisk.classList.remove('go-left','go-right')
                titleRisk.classList.add(direction === 'next'?'go-right':'go-left')

                imageR.classList.remove('slide-out-left','slide-out-right');
                imageR.classList.add(direction === 'next'?'slide-in-right':'slide-in-left');

                setTimeout(() => {
                    imageR.classList.remove('slide-in-right','slide-in-left');
                    titleRisk.classList.remove('go-left','go-right')
                    descriptionRisk.classList.remove('go-left','go-right')
                 },600);
        
            },300);

        }else if(aIndex==6){
            let  data = risks[aIndex];
            let  dataNxt = risks[0];
            let  dataPrev = risks[5];


            titleRisk.textContent = data.title;
            descriptionRisk.textContent = data.description;

            descriptionRisk.classList.add(direction === 'next'?'go-right':'go-left')
            titleRisk.classList.add(direction === 'next'?'go-right':'go-left');
            imageR.classList.add(direction === 'next'?'slide-out-left':'slide-out-right');

            setTimeout(() => {

                imageR.src = data.image;
                imagePrev.src = dataPrev.image;
                imageNext.src = dataNxt.image;

                descriptionRisk.classList.remove('go-left','go-right')
                descriptionRisk.classList.add(direction === 'next'?'go-right':'go-left')

                titleRisk.classList.remove('go-left','go-right')
                titleRisk.classList.add(direction === 'next'?'go-right':'go-left')

                imageR.classList.remove('slide-out-left','slide-out-right');
                imageR.classList.add(direction === 'next'?'slide-in-right':'slide-in-left');

                setTimeout(() => {
                    imageR.classList.remove('slide-in-right','slide-in-left');
                    titleRisk.classList.remove('go-left','go-right')
                    descriptionRisk.classList.remove('go-left','go-right')
                 },600);
        
            },300);

        }else{
            let  data = risks[aIndex];
            let dataNxt = risks[aIndex+1];
            let  dataPrev = risks[aIndex-1];

            titleRisk.textContent = data.title;
            descriptionRisk.textContent = data.description;

            descriptionRisk.classList.add(direction === 'next'?'go-right':'go-left')
            titleRisk.classList.add(direction === 'next'?'go-right':'go-left');
            imageR.classList.add(direction === 'next'?'slide-out-left':'slide-out-right');

            setTimeout(() => {

                imageR.src = data.image;
                imagePrev.src = dataPrev.image;
                imageNext.src = dataNxt.image;

                descriptionRisk.classList.remove('go-left','go-right')
                descriptionRisk.classList.add(direction === 'next'?'go-right':'go-left')

                titleRisk.classList.remove('go-left','go-right')
                titleRisk.classList.add(direction === 'next'?'go-right':'go-left')

                imageR.classList.remove('slide-out-left','slide-out-right');
                imageR.classList.add(direction === 'next'?'slide-in-right':'slide-in-left');

                setTimeout(() => {
                    imageR.classList.remove('slide-in-right','slide-in-left');
                    titleRisk.classList.remove('go-left','go-right')
                    descriptionRisk.classList.remove('go-left','go-right')
                 },600);
        
            },300);
        }
    }

    /**
     * metodo que se encarga de cambiar dinamicamente el contenido de los tipos de medidas preventivas, modificando título, descripción e imagen mostrada al usuario 
     * también se encarga de cambiar el estilo de los botones según el contenido que se solicite.
     * 
     * @author cesarmarquez@unah.hn
     * @since 17/03/2026
     * @date 17/03/2026
     * @version 1.0
     * @param {Number} position la posición en donde se encuentra la data de los tipos de medidas preventivas.
     * @param {HTMLElement} imgTech imagen que se le muestra al usuario que representa el tipo de medida mostrado.
     * @param {HTMLElement} titleTech título respectivo al tipo de medida que se esté mostrando. 
     * @param {HTMLElement} descriptionTech descripción respectivo al tipo de medida que se esté mostrando. 
     * @param {HTMLElement} listButtons lista de botones que permiten cambiar entre los distintos tipos de medidas preventivas.
     * @param {Event} event evento que contiene la interacción del usuario cuando le da click a cualquiera de los botones de listButtons.
     * @returns {void} 
     */
    static updateTech(position,imgTech,titleTech,descriptionTech,listButtons,event){
        const data = techs[position];
        let button = event.target;

        if(data){
            imgTech.src = data.image;
            titleTech.textContent = data.title;
            descriptionTech.textContent = data.description;

            if(position==0){
                button.classList.remove('btn-secondary');
                button.classList.add('btn-danger');

                listButtons[1].classList.remove('btn-danger');
                listButtons[1].classList.add('btn-secondary');

                listButtons[2].classList.remove('btn-danger');
                listButtons[2].classList.add('btn-secondary');
            }else if(position==1){
                button.classList.remove('btn-secondary');
                button.classList.add('btn-danger');

                listButtons[0].classList.remove('btn-danger');
                listButtons[0].classList.add('btn-secondary');

                listButtons[2].classList.remove('btn-danger');
                listButtons[2].classList.add('btn-secondary');
            }else{
                button.classList.remove('btn-secondary');
                button.classList.add('btn-danger');

                listButtons[0].classList.remove('btn-danger');
                listButtons[0].classList.add('btn-secondary');

                listButtons[1].classList.remove('btn-danger');
                listButtons[1].classList.add('btn-secondary');
            }
        }
    }
}


export default ActionLandingPage;