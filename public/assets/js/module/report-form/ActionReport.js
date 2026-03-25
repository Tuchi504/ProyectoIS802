import ReportValidator from "./ReportValidator.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { renderSuccessModal } from "../utils/SuccessModal.js";
import FileSystemManager from "../utils/FileSystemManager.js";

/**
 * Clase que se encarga de mostrar los archivos que sube el usuario, renderizarlos y validar que sus atributos sean los correctos y requeridos para el sistema
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 4.0
 * @since 2026/02/28
 * @date 2026/03/16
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
     * @param {HTMLElement} containerArchives Elemento del formulario donde se mostraran los archivos subidos.
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {string} deleteEvidenceApiURL La URL del endpoint del backend que espera recibir un Id de una evidencia para borrarla.
     * @return {void} no retorna un valor
     */
    static showFile(containerArchives, reportEvidencesPostApiURL, deleteEvidenceApiURL, event) {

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
            const deleteEvidenceButtonId = `delete-${archiveItemId}-button`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);
            customArchiveItemElement.setAttribute("data-delete-evidence-button-id", deleteEvidenceButtonId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, deleteEvidenceApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar las imagenes que seleccionó el usuario en el formulario
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos.
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {string} deleteEvidenceApiURL La URL del endpoint del backend que espera recibir un Id de una evidencia para borrarla.
     * @return {void} no retorna un valor
     */
    static showImage(containerArchives, reportEvidencesPostApiURL, deleteEvidenceApiURL, event) {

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
            const deleteEvidenceButtonId = `delete-${archiveItemId}-button`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);
            customArchiveItemElement.setAttribute("data-delete-evidence-button-id", deleteEvidenceButtonId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, deleteEvidenceApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar los videos que seleccionó el usuario en el formulario
     * recorre cada video que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {string} deleteEvidenceApiURL La URL del endpoint del backend que espera recibir un Id de una evidencia para borrarla.
     * @return {void} no retorna un valor
     */
    static showVideo(containerArchives, reportEvidencesPostApiURL, deleteEvidenceApiURL, event) {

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
            const deleteEvidenceButtonId = `delete-${archiveItemId}-button`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);
            customArchiveItemElement.setAttribute("data-delete-evidence-button-id", deleteEvidenceButtonId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, deleteEvidenceApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar los audios que seleccionó el usuario en el formulario
     * recorre cada audio que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {HTMLElement} containerArchives elemento del formulario donde se mostraran los archivos subidos.
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {string} deleteEvidenceApiURL La URL del endpoint del backend que espera recibir un Id de una evidencia para borrarla.
     * @return {void} no retorna un valor
     */
    static showAudio(containerArchives, reportEvidencesPostApiURL, deleteEvidenceApiURL, event) {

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
            const deleteEvidenceButtonId = `delete-${archiveItemId}-button`;

            const customArchiveItemElement = document.createElement("archive-item");
            customArchiveItemElement.setAttribute("data-file-name", fileName);
            customArchiveItemElement.setAttribute("data-archive-item-id", archiveItemId);
            customArchiveItemElement.setAttribute("data-icon-class", iconClass);
            customArchiveItemElement.setAttribute("data-check-id", checkId);
            customArchiveItemElement.setAttribute("data-spinner-id", spinnerId);
            customArchiveItemElement.setAttribute("data-saved-icon-id", savedIconId);
            customArchiveItemElement.setAttribute("data-delete-evidence-button-id", deleteEvidenceButtonId);

            containerArchives.appendChild(customArchiveItemElement);
            
            const archiveItemElement = containerArchives.querySelector(`div#${archiveItemId}`);

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, deleteEvidenceApiURL);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de enviar una evidencia al backend, incluyendo sincronización en background en caso de que el usuario no tenga conexión o el servidor no esté disponible.
     * @author jesus.zepeda@unah.hn
     * @version 4.0
     * @since 2026/03/06
     * @date 2026/03/16
     * @param {File} archive Archivo que representa una de las evidencias de un reporte. 
     * @param {ArchiveItemElement} archiveItemElement Elemento customizado de HTML que sirve para visualizar el nombre del archivo subido y su estado de carga.
     * @param {HTMLElement} containerArchives Elemento del formulario donde se mostraran los archivos subidos.
     * @param {string} checkId Id del elemento HTML con clases Bootstrap que dibuja un símbolo "check" para indicar al usuario que la evidencia se envió correctamente. 
     * @param {string} spinnerId Id del elemento HTML con clases de Bootstrap que dibuja un "spinner" para indicar al usuario que se está enviando la evidencia. 
     * @param {string} savedIconId Id del elemento HTML con clases de de Bootstrap que dibuja un símbolo de "guardado" para indicar al usuario que se guardó la evidencia y que se sincronizará más tarde.
     * @param {string} deleteEvidenceButtonId Id del HTMLButtonElement contenido en ArchiveItemElement que permite al empleado borrar una evidencia.
     * @param {string} postEvidenceApiURL La url del endpoint del backend que espera recibir por medio del método POST a la evidencia del reporte.
     * @param {string} deleteEvidenceApiURL La url del endpoint del backend que espera recibir por medio del método DELETE al Id de la evidencia del reporte.
     * @returns {void} No retorna ningún valor.
     */
    static async sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, postEvidenceApiURL, deleteEvidenceApiURL) {

        //Guardar archivo fisicamente en OPFS
        await FileSystemManager.saveFile(ActionReport.reportUUID, archive.name, archive);

        //Leer metadata anterior o crearla para este directorio de reporte
        let metadata = {
            reportUUID: ActionReport.reportUUID,
            files: [],
            postEvidenceApiURL: postEvidenceApiURL
        };
        try {
            const existingMetadataFile = await FileSystemManager.readFile(ActionReport.reportUUID, "metadata.json");
            const text = await existingMetadataFile.text();
            metadata = JSON.parse(text);
        } catch(e) {
            //Si no existe, usamos el objeto vacío creado arriba
        }
        
        metadata.files.push(archive.name);
        
        //Guardar archivo de metadata físicamente en OPFS
        await FileSystemManager.saveFile(ActionReport.reportUUID, "metadata.json", JSON.stringify(metadata));

        const check = archiveItemElement.querySelector(`#${checkId}`);
        const spinner = archiveItemElement.querySelector(`#${spinnerId}`);
        const savedIcon = archiveItemElement.querySelector(`#${savedIconId}`);

        if (navigator.onLine) {
            check.classList.add('d-none');
            spinner.classList.remove('d-none');
            savedIcon.classList.add('d-none');
        } else {
            check.classList.add('d-none');
            spinner.classList.add('d-none');
            savedIcon.classList.remove('d-none');
        }

        //Comprobar si el navegador soporta Background Sync
        if ("serviceWorker" in navigator && "SyncManager" in window) {
            try {
                const swRegistration = await navigator.serviceWorker.ready;
                await swRegistration.sync.register("sync-reports");

                if (!navigator.onLine) {

                    const deleteButton = archiveItemElement.querySelector(`#${deleteEvidenceButtonId}`);
                    deleteButton.addEventListener("click", async () => {
                        await FileSystemManager.deleteFile(ActionReport.reportUUID, archive.name);
                        const metadataFile = await FileSystemManager.readFile(ActionReport.reportUUID, "metadata.json");
                        const text = await metadataFile.text();
                        const metadata = JSON.parse(text);
                        metadata.files = metadata.files.filter(file => file !== archive.name);
                        await FileSystemManager.saveFile(ActionReport.reportUUID, "metadata.json", JSON.stringify(metadata));
                        archiveItemElement.remove();
                    });
                }

                //Recibir mensaje del SW
                navigator.serviceWorker.addEventListener("message", event => {
                    if (event.data.type === "SYNC_EVIDENCE_UPLOAD_SUCCESS") {

                        const data = event.data;
                        const evidenceId = data.evidenceId;

                        const check = archiveItemElement.querySelector(`#${checkId}`);
                        const spinner = archiveItemElement.querySelector(`#${spinnerId}`);
                        const saveIcon = archiveItemElement.querySelector(`#${savedIconId}`);
                        const deleteButton = archiveItemElement.querySelector(`#${deleteEvidenceButtonId}`);

                        deleteButton.addEventListener("click", ActionReport.deleteEvidence.bind(null, archive, evidenceId, containerArchives, archiveItemElement, deleteEvidenceApiURL));
                        
                        deleteButton.disabled = false;
                        check.classList.remove('d-none');
                        spinner.classList.add('d-none');
                        saveIcon.classList.add('d-none');
                    }
                });
                return;
            } catch (err) {
                console.error("Background Sync falló al registrarse: ", err);
            }
        }
        //Se intenta subida normal
        if (navigator.onLine) {

            const formData = new FormData();
            formData.append("reportUUID",ActionReport.reportUUID);
            formData.append("evidenceArchive",archive);

            try {

                const response = await fetch(
                    postEvidenceApiURL,
                    {
                        method: 'POST',
                        body: formData
                    }
                );

                if (response.ok) {

                    const data = await response.json();

                    const status = data.status;

                    if (status===true) {

                        const evidenceId = data.evidenceId;

                        const check = archiveItemElement.querySelector(`#${checkId}`);
                        const spinner = archiveItemElement.querySelector(`#${spinnerId}`);
                        const savedIcon = archiveItemElement.querySelector(`#${savedIconId}`);
                        const deleteButton = archiveItemElement.querySelector(`#${deleteEvidenceButtonId}`);

                        deleteButton.addEventListener("click", ActionReport.deleteEvidence.bind(null, archive, evidenceId, containerArchives, archiveItemElement, deleteEvidenceApiURL));
                        
                        deleteButton.disabled = false;
                        check.classList.remove('d-none');
                        spinner.classList.add('d-none');
                        savedIcon.classList.add('d-none');
                        return;
                    
                    } else {

                        console.error(data.message);
                    }
                } else {
                    console.error(`Error en la respuesta del servidor: ${response.status}`);
                }
            } catch (error) {

                console.error(`Error al enviar la evidencia: ${error}`);
            }
        }
    }

    /**
     * Método que se encarga de enviar un reporte anónimo al backend, incluyendo sincronización en background en caso de que el usuario no tenga conexión o el servidor no esté disponible.
     * @author jesus.zepeda@unah.hn, cesarmarquez@unah.hn
     * @version 4.0
     * @since 2026/02/28
     * @date 2026/03/15
     * @param {HTMLDivElement} riskTypesContainer Elemento HTML en el que se renderizan o dibujan los tipos de riesgo que puede selecciona el usuario (empledo) para describir su reporte.
     * @param {HTMLTextAreaElement} riskDescriptionTextarea Elemento HTML que representa un textarea en la que el usuario (empleado) escribe la descripción del riesgo a reportar (opcional).
     * @param {HTMLDivElement} containerArchives Elemento HTML en el que se dibujan o renderizan los archivos que sube el usuario (empleado) como evidencia para el reporte. 
     * @param {string} apiURL La url del endpoint del backend que espera recibir por medio del método POST el reporte con su información.
     * @param {MouseEvent} event Evento del mouse (click) que se dispara cuando el usuario da click sobre el botón de "Enviar reporte".
     * @returns {void} No retorna un valor.
     */
    static async sendReport(riskTypesContainer, riskDescriptionTextarea, riskDescriptionModalCharacterCount, riskDescriptionPreview, containerArchives, apiURL, event) {

        const selectedRiskType = riskTypesContainer.querySelector("input[type='radio']:checked");
        if (!selectedRiskType) {
            renderErrorToast("No se seleccionó ningún tipo de riesgo!");
            return;
        }

        const riskDescription = riskDescriptionTextarea.value;

        if (ActionReport.multipleArchives.length == 0) {
            renderErrorToast("Al menos debe haber una evidencia!");
            return;
        }

        const sendReportButton = event.target;
        sendReportButton.disabled = true;

        const userLocation = ActionReport.userLocation;

        const requestBody = {
            uuid: ActionReport.reportUUID,
            riskType: parseInt(selectedRiskType.value),
            riskDescription: riskDescription,
            userLocation: userLocation,
            apiURL: apiURL
        };
        
        await FileSystemManager.saveFile(ActionReport.reportUUID, "report.json", JSON.stringify(requestBody));

        riskTypesContainer.querySelector("input[type='radio']:checked").checked = false;
        riskDescriptionTextarea.value = "";
        riskDescriptionModalCharacterCount.innerText = "";
        riskDescriptionPreview.innerText = "";
        ActionReport.multipleArchives = [];
        ActionReport.setUserLocation();
        ActionReport.setReportUUID();
        containerArchives.innerHTML = "";
        
        const step1 = document.querySelector("#step-1-container");
        const step2 = document.querySelector("#step-2-container");
        const nextBtn = document.querySelector("#next-step-button");
        if (step1 && step2 && nextBtn) {
            step1.classList.replace('d-none', 'd-flex');
            step2.classList.replace('d-flex', 'd-none');
            nextBtn.disabled = true;
        }

        sendReportButton.disabled = false;
        
        //Comprobar si el navegador soporta Background Sync
        if ('serviceWorker' in navigator && 'SyncManager' in window) {
            const swRegistration = await navigator.serviceWorker.ready;
            await swRegistration.sync.register("sync-reports");
            renderSuccessModal("¡Éxito!", "Tu reporte se enviará de forma segura en segundo plano.");
            return;
        }

        //Intento de subida normal
        if (navigator.onLine) {

            try {
                const response = await fetch(
                    apiURL,
                    {
                        method: "POST",
                        headers: {
                            "Contenty-type": "application/json"
                        },
                        body: JSON.stringify(requestBody)
                    }
                );

                if (response.ok) {

                    const data = await response.json();

                    const status = data.status;

                    if (status===true) {
                        
                        renderSuccessModal("Exito!", "El reporte se envió correctamente!");
                        return;
                    
                    } else {

                        console.error(data.message);
                    }

                } else {

                    console.error(`Error en la respuesta del servidor: ${response.status}`);
                    return;
                }

            } catch (error) {

                console.error(`Error al enviar el reporte: ${error}`);
                return;
            }
        } else {

            renderSuccessModal("¡Éxito!", "Tu reporte se enviará cuando tengas conexión a internet y estés dentro en la app.");
            return;
        }
    }

    /**
     * Método que se encarga de borrar una evidencia si aun el usuario no ha enviado el reporte.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/09
     * @date 2026/03/09
     * @param {File} archive El archivo de la evidencia que se desea borrar. 
     * @param {string} evidenceId El id de la evidencia que se desea borrar.
     * @param {HTMLDivElement} containerArchives El contenedor en el DOM de las evidencias.
     * @param {HTMLDivElement} archiveItemElement El elemento en el DOM de la evidencia que se desea borrar.
     * @param {string} deleteEvidenceApiURL La url del endpoint del backend que espera recibir por medio del método DELETE el id de la evidencia que se desea borrar.
     * @param {MouseEvent} event Evento del mouse (click) que se dispara cuando el usuario da click sobre el botón de "X" de eliminar evidencia.
     * @returns {void} No retorna un valor.
     */
    static async deleteEvidence(archive, evidenceId, containerArchives, archiveItemElement, deleteEvidenceApiURL, event) {

        try {

            const response = await fetch(
                `${deleteEvidenceApiURL}${evidenceId}`,
                {
                    method: "DELETE"
                }
            );

            if (response.ok) {

                const data = await response.json();
                const status = data.status;

                if (status===true) {

                    await FileSystemManager.deleteFile(ActionReport.reportUUID, archive.name);
                    const metadataFile = await FileSystemManager.readFile(ActionReport.reportUUID, "metadata.json");
                    const metadata = JSON.parse(await metadataFile.text());
                    metadata.files = metadata.files.filter(file => file !== archive.name);
                    await FileSystemManager.saveFile(ActionReport.reportUUID, "metadata.json", JSON.stringify(metadata));

                    ActionReport.multipleArchives.splice(ActionReport.multipleArchives.indexOf(archive), 1);
                    containerArchives.removeChild(archiveItemElement);
                } else {
                    
                    console.error(data.message);
                }

            } else {

                throw new Error("No se pudo eliminar la evidencia!");
            }

        } catch (error) {

            console.error(error);
        }
    }
}

export default ActionReport;