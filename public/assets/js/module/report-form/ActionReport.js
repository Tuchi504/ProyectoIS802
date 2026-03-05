import ValidatorReport from "./ValidatorReport.js";

/**
 * Clase que se encarga de mostrar los archivos que sube el usuario, renderizarlos y validar que sus atributos sean los correctos y requeridos para el sistema
 * @author cesarmarquez@unah.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 */
class ActionReport {

    //arreglo de archivos que llena el usuario dinamicamente cuando seleeciona archivos
    static multipleArchives=[];    
        /**
     * metodo que se encarga de renderizar cada uno de los videos que suba el usuario
     * se llama a una promesa ya que los videos al tener que renderizarse no se hara de inmediato
     * para que el navegador pueda renderizar el video necesitara acceder a la memoria ram  
     * a ese acceso a la memoria lo manejaremos con una url que sera la fuente asociada a la imagen
     * una vez renderizada el video se obtiene su duracion y se descarta la url para que no siga consumiendo memoria
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {File} archive archivo que subio el usuario
     * @return {Promise<int>} promesa que contiene la duracion del video en seg
     */
    static getVideoDuration(archive) {

        return new Promise((resolve) => {

            const url = URL.createObjectURL(archive);

            const video = document.createElement('video');
            video.preload = 'metadata'; 
            video.onloadedmetadata = () => {
                window.URL.revokeObjectURL(video.src);
                resolve(video.duration); 
            };
            video.src = url;
        });
    }

    /**
     * metodo que se encarga de validar que la duracion del video no sea extremadamente larga
     * recorre cada uno de los archivos subidos por el usuario en busca de videos
     * una vez encuentra videos los renderiza
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @return {Boolean} retorna true si el video no sobrepasa el minuto, en caso contrario retorna false
     */
    static async validateVideo() {

        for (const archive of ActionReport.multipleArchives) {

            if (ValidatorReport.vid_format(archive.name)) {

                const duration = await ActionReport.getVideoDuration(archive);

                if (duration > 60) {
                    
                    return false;
                }
            } 
        }
        return true;
    }

    /**
     * metodo que se encarga de validar que las dimensiones de la imagen no sean extremedamente pequeñas o altas
     * recorre cada uno de los archivos subidos por el usuario en busca de imagenes
     * una vez encuentra imagenes las renderiza
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @return {Boolean} retorna true si la imagen cumple el rango correcto, en caso contrario retorna false
     */
    static async validatePixels() {

        for (const archive of ActionReport.multipleArchives) {
        
            if(ValidatorReport.img_format(archive.name)) {
                
                const dim = await ActionReport.getDimensions(archive);

                if (dim.widthimg < 640 || dim.heightimg<480) {
                
                    return false;
                
                } else if(dim.widthimg>4000 || dim.heightimg>3000) {
                
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * metodo que se encarga de renderizar cada una de las imagenes que suba el usuario
     * se llama a una promesa ya que las imagenes al tener que renderizarse no se hara de inmediato
     * para que el navegador pueda renderizar la imagen necesitara acceder a la memoria ram  
     * a ese acceso a la memoria lo manejaremos con una url que sera la fuente asociada a la imagen
     * una vez renderizada la imagen se obtienen sus dimensiones y se descarta la url para que no siga consumiendo memoria
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {File} archive archivo que subio el usuario
     * @return {Promise<object>} promesa que contiene un objeto que tiene la anchura y altura de la imagen
     */
    static getDimensions(archive) { 

        return new Promise((resolve) => { 

            const url = URL.createObjectURL(archive);
            const img = new Image(); 
            img.onload = () => { 
                const dimensions = { 
                    widthimg: img.width, 
                    heightimg: img.height, 
                }; 
                URL.revokeObjectURL(url); 
                resolve(dimensions); 
            };

            img.src = url; 
        }); 
    }

        /**
     * metodo que se encarga de validar que la duracion del audio no sea extremadamente larga
     * recorre cada uno de los archivos subidos por el usuario en busca de audios
     * una vez encuentra audios los renderiza
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @return {Boolean} retorna true si el audio no sobrepasa el minuto, en caso contrario retorna false
     */
    static async validateAudio() {

        for (const archive of ActionReport.multipleArchives) {

            if (ValidatorReport.aud_format(archive.name)) {

                const duration = await ActionReport.getAudioDuration(archive);

                if (duration > 60) {
                    return false;
                }
            }
        }
        return true;
    }

        /**
     * metodo que se encarga de renderizar cada uno de los audios que suba el usuario
     * se llama a una promesa ya que los audios al tener que renderizarse no se hara de inmediato
     * para que el navegador pueda renderizar el audio necesitara acceder a la memoria ram  
     * a ese acceso a la memoria lo manejaremos con una url que sera la fuente asociada a la imagen
     * una vez renderizado el audio se obtiene su duracion y se descarta la url para que no siga consumiendo memoria
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {File} archive archivo que subio el usuario
     * @return {Promise<int>} promesa que contiene la duracion en seg del audio
     */
    static getAudioDuration(archive) {

        return new Promise((resolve) => {

            url = URL.createObjectURL(archive);

            const audio = new Audio();
            
            audio.onloadedmetadata = () => {
                window.URL.revokeObjectURL(audio.src);
                resolve(audio.duration); 
            };
            audio.src = url;
        });
    }

    /**
     * metodo que se encarga de mostrar los archivos que selecciono el usuario en el formulario
     * recorre cada archivo que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showFiles(containerArchives, event) {

        Array.from(event.target.files).forEach(archive => {

            const item = document.createElement("div");
            item.className = "archive-item d-flex align-items-center p-2 mb-2";

            item.innerHTML = `
                <i class="bi bi-archive me-2"></i>
                <span>${archive.name}</span>
                `;
            
            containerArchives.appendChild(item);
            
            ActionReport.multipleArchives.push(archive);

        });

    }

    /**
     * metodo que se encarga de mostrar los videos que selecciono el usuario en el formulario
     * recorre cada video que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showVideos(containerArchives, event) {

        Array.from(event.target.files).forEach(archive => {

            const item = document.createElement("div");
            item.className = "archive-item d-flex align-items-center p-2 mb-2";

            item.innerHTML = `
                <i class="bi bi-file-earmark-play-fill me-2"></i>
                <span>${archive.name}</span>
                `;
            containerArchives.appendChild(item);    
            ActionReport.multipleArchives.push(archive);

        });
    }

    /**
     * metodo que se encarga de mostrar los audios que selecciono el usuario en el formulario
     * recorre cada audio que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showAudios(containerArchives, event) {

        Array.from(event.target.files).forEach(archive => {

            const item = document.createElement("div");
            item.className = "archive-item d-flex align-items-center p-2 mb-2";

            item.innerHTML = `
                <i class="bi bi-file-earmark-music-fill me-2"></i>
                <span>${archive.name}</span>
                `;
            
            containerArchives.appendChild(item);
            ActionReport.multipleArchives.push(archive);    
        });
    }

    //metodo no relevante que solo sirvio como forma de verificacion de una correcta ejecucion de los otros metodos
    static async send(content_box, event){
        let checker = true;

        let textArea = content_box.querySelectorAll("textarea");

        ActionReport.multipleArchives.forEach(archive => {
            if(archive.size>100*1024*1024){
                checker = false;
            }
        });

        const verifierPixels = await ActionReport.validatePixels();

        const verifierDurationVideos = await ActionReport.validateVideo();

        const verifierDurationAudios = await ActionReport.validateAudio();

        let description = textArea[0].value;

        if (ValidatorReport.html_format(description)) {
            console.log("La descripción no puede contener código HTML");
        }

        if (verifierPixels==false) {
            console.log("La resolución de la imagen no es válida");
        }

        if (verifierDurationVideos==false) {
            console.log("La duración del video es muy larga");
        }

        if (verifierDurationAudios==false) {
            console.log("La duración del audio es muy larga")
        }
    }
}

export default ActionReport;
