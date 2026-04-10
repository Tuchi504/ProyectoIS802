import FileSystemManager from "../utils/FileSystemManager.js";
import risks from "./data/RisksData.js"
import techs from "./data/TechsData.js"
import { renderErrorToast } from "../utils/ErrorToast.js";

const directory = "members";
const fileName = "commisionMembers.json"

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
     * @date 29/03/2026
     * @version 2.0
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

    /**
     * Método que se encarga de generar el HTML de los usuarios con un puesto en la comisión.
     * 
     * @author cesarmarquez@unah.hn
     * @since /03/2026
     * @date /03/2026
     * 
     * @version 1.0
     * @param {HTMLElement} containerMembers contenedor donde se van a colocar todos los usuarios con un puesto en la comisión.
     * @param {Array} data Array de JSON's que almacena la información del usuario.
     */
    static processData(containerMembers,data){
        containerMembers.innerHTML="";

        data.forEach(item => {

            const div = document.createElement("div");
            div.classList.add("col-12", "col-md-6", "mb-3");

            div.innerHTML = `
            <div class="border border-2 border-secondary rounded-3 p-3 text-white d-flex align-items-center">
                <i class="bi bi-person-badge-fill me-3"></i>
                <div>
                    <div class="fw-bold">
                        ${item.full_name}
                    </div>
                    <div class="text-secondary small">
                        Rol: ${item.roles}
                    </div>
                    <div class="text-secondary small">
                        Correo electrónico: ${item.email}
                    </div>
                    <div class="text-secondary small">
                        Puesto en la comisión: ${item.position}<br>
                        Tipo de miembro en la comisión: ${item.type_user}
                    </div>
                </div>
            </div>
            `;

            containerMembers.appendChild(div);
        });
    }


    /**
     * Método encargado de inicializar las acciones para que el navegador pueda acceder a la información de los usuarios  cuando este tiene conexión o carece de esta.
     * @author cesarmarquez@unah.hn
     * @since 23/03/2026
     * @date    29/03/2026
     * @version 2.0
     * 
     * @param {HTMLElement} containerMembers
     * @returns {void} 
     */
    static async start(containerMembers) {

        if (navigator.onLine) {
            await ActionLandingPage.syncWithServer(containerMembers);
        }else{
            await ActionLandingPage.loadLocal(containerMembers);
        }
    }

    /**
     * Método que se encarga de leer el archivo en la cache que contendrá la ultima información de los usuarios que se haya pedido cuando hubo conexión a internet.
     * @author cesarmarquez@unah.hn
     * @since 03/2026
     * @date    03/2026
     * @version 1.0
     * 
     * @param {HTMLElement} containerMembers contenedor donde se van a colocar todos los usuarios con un puesto en la comisión.
     */
    static async loadLocal(containerMembers) {
        try {
            const file = await FileSystemManager.readFile(directory,fileName);
            const content = await file.text();
            const data = JSON.parse(content);
            console.log(data);

            if (data && data.length > 0) {
                console.log(data);
                ActionLandingPage.processData(containerMembers, data);
            }
        } catch (error) {
            renderErrorToast("No hay datos locales de la comisión aún.");
        }
    }

    /**
     * Método que se encarga de si hay conexión a internet realizar una petición para obtener todos los usuarios que tengan un puesto en la comisión.
     * Así como mandar a llamar una función que crea un archivo en la cache del navegador que almacenará la información de los usuarios.
     * @author cesarmarquez@unah.hn
     * @since 03/2026
     * @date    03/2026
     * @version 1.0
     * 
     * @param {HTMLElement} containerMembers contenedor donde se van a colocar todos los usuarios con un puesto en la comisión.
     */
    static async syncWithServer(containerMembers){

        try {
            const response = await fetch('api/users/get/user_position/index.php',{
                method: 'GET'
            });

            if(response.ok){
                const result = await response.json();

                if(result.status){

                    await FileSystemManager.saveFile(directory,fileName, JSON.stringify(result));

                    ActionLandingPage.processData(containerMembers, result.data);
                }else{
                    renderErrorToast("No se pudo comunicar con la base de datos.");
                }

            }

        } catch (error) {
            renderErrorToast(error);
        }
    }


}


export default ActionLandingPage;