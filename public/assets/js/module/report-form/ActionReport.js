import ReportValidator from "./ReportValidator.js";
import { renderErrorToast } from "../utils/ErrorToast.js";

/**
 * Clase que se encarga de mostrar los archivos que sube el usuario, renderizarlos y validar que sus atributos sean los correctos y requeridos para el sistema
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 */
class ActionReport {

    //arreglo de archivos que llena el usuario dinámicamente cuando selecciona archivos
    static multipleArchives=[];
    //uuid que se le asigna al reporte y a las evidencias para su manejo en el backend
    static reportUUID;
    //arreglo que almacena la localizacion del usuario
    static userLocation={};

    static setReportUUID() {

        ActionReport.reportUUID = crypto.randomUUID();
    }

    static setUserLocation() {

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    
                    ActionReport.userLocation.latitude = position.coords.latitude;
                    ActionReport.userLocation.longitude = position.coords.longitude;
                }
            );

        } else {

            renderErrorToast("Geolocalización no soportada.");
        }
    }

    /**
     * Método que se encarga de renderizar cada uno de los videos que suba el usuario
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
     * Método que se encarga de validar que la duración del video no sea extremadamente larga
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

            if (ReportValidator.vid_format(archive.name)) {

                const duration = await ActionReport.getVideoDuration(archive);

                if (duration > 60) {
                    
                    return false;
                }
            } 
        }
        return true;
    }

    /**
     * Método que se encarga de validar que las dimensiones de la imagen no sean extremedamante pequeñas o grandes
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {File} image_file archivo que subió el usuario
     * @return {Boolean} retorna true si la imagen cumple el rango correcto, en caso contrario retorna false
     */
    static async validatePixels(image_file) {

        const dim = await ActionReport.getDimensions(image_file);

        if (dim.widthimg < 640 || dim.heightimg<480) {
                
            return false;
                
        } else if (dim.widthimg>4000 || dim.heightimg>3000) {
                
            return false;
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
     * Método que se encarga de validar que la duracion del audio no sea extremadamente larga
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {File} audio_file archivo que subió el usuario
     * @return {Boolean} retorna true si el audio no sobrepasa el minuto, en caso contrario retorna false
     */
    static async validateAudio(audio_file) {

        const audio_duration = await ActionReport.getAudioDuration(audio_file);

        if (audio_duration > 60) {
            return false;
        }
        return true;
    }

    /**
     * Método que se encarga de renderizar cada uno de los audios que suba el usuario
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
     * Método que se encarga de mostrar los archivos que selecciono el usuario en el formulario
     * recorre cada archivo que haya subido el usuario, obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showFile(containerArchives, reportEvidencesPostApiURL, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.file_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }
            const fileExists = ActionReport.multipleArchives.some(item => 
                item.name === archive.name &&
                item.size === archive.size
            );
            if (fileExists) {
                renderErrorToast(`${archive.name} ya ha sido seleccionado!`);
                return;
            }

            if (archive.size > 20 * 1024 * 1024) {
                renderErrorToast(`${archive.name} excede el tamaño máximo de 20MB!`);
                return;
            }

            ActionReport.multipleArchives.push(archive);

            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.multipleArchives.length}`;
            const iconClass = "bi-archive";
            const checkId = `${archiveItemId}-check`;
            const spinnerId = `${archiveItemId}-spinner`;
            const savedIconId = `${archiveItemId}-saved-icon`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);
            const deleteButton = archiveItemElement.querySelector("button");

            deleteButton.addEventListener("click", () => {
                ActionReport.multipleArchives.splice(ActionReport.multipleArchives.indexOf(archive), 1);
                containerArchives.removeChild(archiveItemElement);
            });

            ActionReport.sendArchive(archive, archiveItemElement, checkId, spinnerId, savedIconId, reportEvidencesPostApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar las imagenes que seleccionó el usuario en el formulario
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showImage(containerArchives, reportEvidencesPostApiURL, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.img_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }
            const fileExists = ActionReport.multipleArchives.some(item => 
                item.name === archive.name &&
                item.size === archive.size
            );
            if (fileExists) {
                renderErrorToast(`${archive.name} ya ha sido seleccionado!`);
                return;
            }

            if (archive.size > 20 * 1024 * 1024) {
                renderErrorToast(`${archive.name} excede el tamaño máximo de 20MB!`);
                return;
            }
            
            ActionReport.multipleArchives.push(archive);
            
            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.multipleArchives.length}`;
            const iconClass = "bi-image";
            const checkId = `${archiveItemId}-check`;
            const spinnerId = `${archiveItemId}-spinner`;
            const savedIconId = `${archiveItemId}-saved-icon`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);
            const deleteButton = archiveItemElement.querySelector("button");

            deleteButton.addEventListener("click", () => {
                ActionReport.multipleArchives.splice(ActionReport.multipleArchives.indexOf(archive), 1);
                containerArchives.removeChild(archiveItemElement);
            });

            ActionReport.sendArchive(archive, archiveItemElement, checkId, spinnerId, savedIconId, reportEvidencesPostApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar los videos que selecciono el usuario en el formulario
     * recorre cada video que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showVideo(containerArchives, reportEvidencesPostApiURL, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.vid_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }

            const fileExists = ActionReport.multipleArchives.some(item => 
                item.name === archive.name &&
                item.size === archive.size
            );
            if (fileExists) {
                renderErrorToast(`${archive.name} ya ha sido seleccionado!`);
                return;
            }

            if (archive.size > 50 * 1024 * 1024) {
                renderErrorToast(`${archive.name} excede el tamaño máximo de 50MB!`);
                return;
            }

            ActionReport.multipleArchives.push(archive);

            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.multipleArchives.length}`;
            const iconClass = "bi-file-earmark-play-fill";
            const checkId = `${archiveItemId}-check`;
            const spinnerId = `${archiveItemId}-spinner`;
            const savedIconId = `${archiveItemId}-saved-icon`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);
            const deleteButton = archiveItemElement.querySelector("button");

            deleteButton.addEventListener("click", () => {
                ActionReport.multipleArchives.splice(ActionReport.multipleArchives.indexOf(archive), 1);
                containerArchives.removeChild(archiveItemElement);
            });

            ActionReport.sendArchive(archive, archiveItemElement, checkId, spinnerId, savedIconId, reportEvidencesPostApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar los audios que selecciono el usuario en el formulario
     * recorre cada audio que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @return {void} no retorna un valor
     */
    static showAudio(containerArchives, reportEvidencesPostApiURL, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.aud_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }

            const fileExists = ActionReport.multipleArchives.some(item => 
                item.name === archive.name &&
                item.size === archive.size
            );
            if (fileExists) {
                renderErrorToast(`${archive.name} ya ha sido seleccionado!`);
                return;
            }

            if (archive.size > 15 * 1024 * 1024) {
                renderErrorToast(`${archive.name} excede el tamaño máximo de 15MB!`);
                return;
            }

            ActionReport.multipleArchives.push(archive);

            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.multipleArchives.length}`;
            const iconClass = "bi-file-earmark-music-fill";
            const checkId = `${archiveItemId}-check`;
            const spinnerId = `${archiveItemId}-spinner`;
            const savedIconId = `${archiveItemId}-saved-icon`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);
            const deleteButton = archiveItemElement.querySelector("button");

            deleteButton.addEventListener("click", () => {
                ActionReport.multipleArchives.splice(ActionReport.multipleArchives.indexOf(archive), 1);
                containerArchives.removeChild(archiveItemElement);
            });

            ActionReport.sendArchive(archive, archiveItemElement, checkId, spinnerId, savedIconId, reportEvidencesPostApiURL);
        });
        event.target.value = "";
    }

    static async sendArchive(archive, archiveItemElement, checkId, spinnerId, savedIconId, apiURL) {

        if (navigator.onLine) {

            try {
                const formData = new FormData();
                formData.append("reportUUID",ActionReport.reportUUID);
                formData.append("evidenceArchive",archive);

                const response = await fetch(
                    apiURL,
                    {
                        method: 'POST',
                        body: formData
                    }
                );

                if (!response.ok) {

                    const check = archiveItemElement.querySelector(`#${checkId}`);
                    const spinner = archiveItemElement.querySelector(`#${spinnerId}`);

                    check.classList.remove('d-none');
                    spinner.classList.add('d-none');
                    return;
                }

            } catch (error) {
                console.error(error);
                //se pasa a background sync
                ActionReport.sendWithBackgroundSync(archive, archiveItemElement, checkId, spinnerId, savedIconId);
                return;
            }
        }
        //background sync
        ActionReport.sendWithBackgroundSync(archive, archiveItemElement, checkId, spinnerId, savedIconId);
        return;
    }

    static async sendWithBackgroundSync(archive, archiveItemElement, checkId, spinnerId, savedIconId) {

        if (navigator.serviceWorker.controller) {
            
            navigator.serviceWorker.controller.postMessage(
                {
                    type: "SAVE_ARCHIVE",
                    payload: {
                        uuid: ActionReport.reportUUID,
                        fileName: archive.name,
                        fileType: archive.type,
                        fileLastModified: archive.lastModified,
                        blob: archive //File extiende de Blob
                    }
                }
            );

            //cambiar íconos para mostrar que se cargará después la evidencia
            const check = archiveItemElement.querySelector(`#${checkId}`);
            const spinner = archiveItemElement.querySelector(`#${spinnerId}`);
            const savedIcon = archiveItemElement.querySelector(`#${savedIconId}`);

            check.classList.add('d-none');
            spinner.classList.add('d-none');
            savedIcon.classList.remove('d-none');
        } else {

            console.log("No hay service worker");
        }
    }

    static async sendReport(riskTypesContainer, riskDescriptionTextarea, reportsPostApiURL, event) {

        let checker = true;

        let textArea = content_box.querySelectorAll("textarea");

        ActionReport.multipleArchives.forEach(archive => {
            if(archive.size>50*1024*1024){
                checker = false;
            }
        });

        const verifierPixels = await ActionReport.validatePixels();

        const verifierDurationVideos = await ActionReport.validateVideo();

        const verifierDurationAudios = await ActionReport.validateAudio();

        let description = textArea[0].value;

        if (ReportValidator.html_format(description)) {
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