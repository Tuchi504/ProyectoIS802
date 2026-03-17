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
     * metodo responsable de agarrar la interaccion del usuario con los tipos de riesgos ocupacionales
     * logrando que si se efectuan clicks en los botones para ir adelante o atrás se logre cambiar dinamicamente
     * el contenido del tipo de riesgo en cuestión.
     * asimismo, participa en el proceso necesario para agregarle animaciones a los cambios de riesgos ocupacionales. 
     *
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 10/03/2026
     * @date 10/03/2026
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

            imageR.classList.add(direction === 'next'?'slide-out-left':'slide-out-right');

            setTimeout(() => {

                imageR.src = data.image;
                imagePrev.src = dataPrev.image;
                imageNext.src = dataNxt.image;

                imageR.classList.remove('slide-out-left','slide-out-right');
                imageR.classList.add(direction === 'next'?'slide-in-right':'slide-in-left');

                setTimeout(() => {
                    imageR.classList.remove('slide-in-right','slide-in-left');
                 },600);
        
            },300);

        }else if(aIndex==6){
            let  data = risks[aIndex];
            let  dataNxt = risks[0];
            let  dataPrev = risks[5];


            titleRisk.textContent = data.title;
            descriptionRisk.textContent = data.description;

            imageR.classList.add(direction === 'next'?'slide-out-left':'slide-out-right');

            setTimeout(() => {

                imageR.src = data.image;
                imagePrev.src = dataPrev.image;
                imageNext.src = dataNxt.image;

                imageR.classList.remove('slide-out-left','slide-out-right');
                imageR.classList.add(direction === 'next'?'slide-in-right':'slide-in-left');

                setTimeout(() => {
                    imageR.classList.remove('slide-in-right','slide-in-left');
                },600);
        
            },300);

        }else{
            let  data = risks[aIndex];
            let dataNxt = risks[aIndex+1];
            let  dataPrev = risks[aIndex-1];

            titleRisk.textContent = data.title;
            descriptionRisk.textContent = data.description;

            imageR.classList.add(direction === 'next'?'slide-out-left':'slide-out-right');

            setTimeout(() => {

                imageR.src = data.image;
                imagePrev.src = dataPrev.image;
                imageNext.src = dataNxt.image;

                imageR.classList.remove('slide-out-left','slide-out-right');
                imageR.classList.add(direction === 'next'?'slide-in-right':'slide-in-left');

                setTimeout(() => {
                    imageR.classList.remove('slide-in-right','slide-in-left');
                },600);
        
             },300);
        }
    }

}


export default ActionLandingPage;