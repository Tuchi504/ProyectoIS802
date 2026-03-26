import ReportValidator from "./ReportValidator.js";
import { renderErrorToast } from "../utils/ErrorToast.js";
import { renderSuccessModal } from "../utils/SuccessModal.js";
import FileSystemManager from "../utils/FileSystemManager.js";

/**
 * Clase que se encarga de mostrar los archivos que sube el usuario, renderizarlos y validar que sus atributos sean los correctos y requeridos para el sistema
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
 * @version 5.0
 * @since 2026/02/28
 * @date 2026/03/20
 */
class ActionReport {

    //arreglo de tipos de riesgo seleccionados por el empleado
    static selectedRiskTypes=[];
    //arreglo de archivos que llena el empleado dinámicamente cuando sube archivos al sistema (que aun no se han enviado al backend)
    static uploadedArchives=[];
    //uuid que se le asigna al reporte y a las evidencias para su manejo en el backend
    static reportUUID;

    /**
     * Método que se encarga de agregar un tipo de riesgo al arreglo de tipos de riesgo seleccionados
     * @param {String} riskType Value del checkbox del tipo de riesgo seleccionado
     */
    static addSelectedRiskType(riskType) {

        ActionReport.selectedRiskTypes.push(riskType);
    }

    /**
     * Método que se encarga de eliminar un tipo de riesgo del arreglo de tipos de riesgo seleccionados
     * @param {String} riskType Value del checkbox del tipo de riesgo a eliminar
     */
    static removeSelectedRiskType(riskType) {

        ActionReport.selectedRiskTypes.splice(ActionReport.selectedRiskTypes.indexOf(riskType), 1);
    }

    /**
     * Método que se encarga de obtener el arreglo de tipos de riesgo seleccionados
     * @returns {Array<String>} Arreglo de tipos de riesgo seleccionados
     */
    static getSelectedRiskTypes() {

        return ActionReport.selectedRiskTypes;
    }

    /**
     * Método que se encarga de agregar un archivo al arreglo de archivos subidos
     * @param {File} archive Archivo que subió el empleado al frontend
     */
    static addUploadedArchive(archive) {

        ActionReport.uploadedArchives.push(archive);
    }

    /**
     * Método que se encarga de eliminar un archivo del arreglo de archivos subidos
     * @param {File} archive Archivo a eliminar subido por el empleado al frontend
     */
    static removeUploadedArchive(archive) {

        ActionReport.uploadedArchives.splice(ActionReport.uploadedArchives.indexOf(archive), 1);
    }

    /**
     * Método que se encarga de resetear el arreglo de archivos subidos
     */
    static resetUploadedArchives() {

        ActionReport.uploadedArchives = [];
    }

    /**
     * Método que se encarga de obtener el arreglo de archivos subidos
     * @returns {Array<File>} Arreglo de archivos subidos por el empleado al frontend
     */
    static getUploadedArchives() {

        return ActionReport.uploadedArchives;
    }

    /**
     * Método que se encarga de generar un UUID para el reporte que identifica también a los archivos subidos
     */
    static setReportUUID() {

        ActionReport.reportUUID = crypto.randomUUID();
    }

    /**
     * Método que se encarga de obtener el UUID del reporte
     * @returns {String} UUID del reporte
     */
    static getReportUUID() {

        return ActionReport.reportUUID;
    }

    /**
     * Método que se encarga de obtener la ubicación del empleado
     * @returns {Promise<Object>} Promesa que contiene la ubicación del empleado, se resuelve si el empleado acepta el permiso y se rechaza si el empleado no acepta el permiso o no tenía el GPS encendido.
     */
    static getUserLocation = () => {
        return new Promise((resolve, reject) => {

            if (!navigator.geolocation) {
                reject("Tu navegador no soporta la geolocalización!");
            }

            navigator.geolocation.getCurrentPosition(
                //Callback de éxito (el empleado aceptó el permiso)
                (position) => {

                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    });
                },
                //Callback de fracaso (el empleado no aceptó el permiso o no tenía el GPS encendido)
                (error) => {
                    switch(error.code) {
                        case error.TIMEOUT:
                            reject("Se agotó el tiempo de espera para solicitud de ubicación!");
                            break;
                        case error.PERMISSION_DENIED:
                            reject("Es obligatorio que sepamos tu ubicación para el cotejo de tu evidencia!");
                            break;
                        case error.POSITION_UNAVAILABLE:
                            reject("Ubicación no disponible, posiblemente tu GPS esté apagado!");
                            break;
                        default:
                            reject("Ocurrió un error desconocido al obtener la ubicación.");
                            break;
                    }
                },
                //Opciones de solicitud de ubicación
                {
                    enableHighAccuracy: true,
                    maximumAge: 0,
                    timeout: 40000
                }
            );
        });
    }

    /**
     * Método que se encarga de renderizar cada uno de los videos que suba el usuario
     * se llama a una promesa ya que los videos al tener que renderizarse no se hara de inmediato
     * para que el navegador pueda renderizar el video necesitara acceder a la memoria ram  
     * a ese acceso a la memoria lo manejaremos con una url que sera la fuente asociada a la imagen
     * una vez renderizada el video se obtiene su duración y se descarta la url para que no siga consumiendo memoria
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

        for (const archive of ActionReport.getUploadedArchives()) {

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
     * @version 3.0
     * @since 2026/02/28
     * @date 2026/03/20
     * @param {HTMLElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLElement} containerArchives Elemento del formulario donde se muestran los archivos subidos.
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {HTMLElement} sendReportButton Boton de enviar el reporte.
     * @param {Event} event Evento change del input de archivos.
     * @return {void} no retorna un valor
     */
    static showFile(riskTypesContainer, containerArchives, reportEvidencesPostApiURL, sendReportButton, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.file_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }
            const fileExists = ActionReport.getUploadedArchives().some(item => 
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

            ActionReport.addUploadedArchive(archive);

            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.getUploadedArchives().length}`;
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

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, riskTypesContainer, sendReportButton);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar las imagenes que seleccionó el usuario en el formulario
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/02/28
     * @date 2026/03/20
     * @param {HTMLElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLElement} containerArchives Elemento del formulario donde se muestran los archivos subidos.
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {HTMLElement} sendReportButton Boton de enviar el reporte.
     * @param {Event} event Evento change del input de imagenes.
     * @return {void} no retorna un valor
     */
    static showImage(riskTypesContainer, containerArchives, reportEvidencesPostApiURL, sendReportButton, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.img_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }
            const fileExists = ActionReport.getUploadedArchives().some(item => 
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
            
            ActionReport.addUploadedArchive(archive);
            
            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.getUploadedArchives().length}`;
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

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, riskTypesContainer, sendReportButton);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar los videos que seleccionó el usuario en el formulario
     * recorre cada video que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/02/28
     * @date 2026/03/20
     * @param {HTMLElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLElement} containerArchives Elemento del formulario donde se muestran los archivos subidos
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {HTMLElement} sendReportButton Boton de enviar el reporte.
     * @param {Event} event Evento change del input de videos.
     * @return {void} no retorna un valor
     */
    static showVideo(riskTypesContainer, containerArchives, reportEvidencesPostApiURL, sendReportButton, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.vid_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }

            const fileExists = ActionReport.getUploadedArchives().some(item => 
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

            ActionReport.addUploadedArchive(archive);

            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.getUploadedArchives().length}`;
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

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, riskTypesContainer, sendReportButton);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de mostrar los audios que seleccionó el usuario en el formulario
     * recorre cada audio que haya subido el usuario,obteniendo sus atributos para asi crear un elementos html
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn
     * @version 3.0
     * @since 2026/02/28
     * @date 2026/03/20
     * @param {HTMLElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLElement} containerArchives Elemento del formulario donde se muestran los archivos subidos.
     * @param {string} reportEvidencesPostApiURL La URL del endpoint del backend que espera recibir a los archivos de evidencias.
     * @param {HTMLElement} sendReportButton Boton de enviar el reporte.
     * @param {Event} event Evento change del input de audios.
     * @return {void} no retorna un valor
     */
    static showAudio(riskTypesContainer, containerArchives, reportEvidencesPostApiURL, sendReportButton, event) {

        Array.from(event.target.files).forEach(archive => {

            if (!ReportValidator.aud_format(archive.name)) {
                renderErrorToast(`${archive.name} no es válido!`);
                return;
            }

            const fileExists = ActionReport.getUploadedArchives().some(item => 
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

            ActionReport.addUploadedArchive(archive);

            const fileName = archive.name;
            const archiveItemId = `archive-item-${ActionReport.getUploadedArchives().length}`;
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

            ActionReport.sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, reportEvidencesPostApiURL, riskTypesContainer, sendReportButton);
        });
        event.target.value = "";
    }

    /**
     * Método que se encarga de enviar una evidencia al backend, incluyendo sincronización en background en caso de que el usuario no tenga conexión o el servidor no esté disponible.
     * @author jesus.zepeda@unah.hn
     * @version 6.0
     * @since 2026/03/06
     * @date 2026/03/25
     * @param {File} archive Archivo que representa una de las evidencias de un reporte. 
     * @param {HTMLElement} containerArchives Elemento del formulario donde se muestran los archivos subidos.
     * @param {ArchiveItemElement} archiveItemElement Elemento customizado de HTML que sirve para visualizar el nombre del archivo subido y su estado de carga.
     * @param {string} checkId Id del elemento HTML con clases Bootstrap que dibuja un símbolo "check" para indicar al usuario que la evidencia se envió correctamente. 
     * @param {string} spinnerId Id del elemento HTML con clases de Bootstrap que dibuja un "spinner" para indicar al usuario que se está enviando la evidencia. 
     * @param {string} savedIconId Id del elemento HTML con clases de de Bootstrap que dibuja un símbolo de "guardado" para indicar al usuario que se guardó la evidencia y que se sincronizará más tarde.
     * @param {string} deleteEvidenceButtonId Id del HTMLButtonElement contenido en ArchiveItemElement que permite al empleado borrar una evidencia.
     * @param {string} postEvidenceApiURL La url del endpoint del backend que espera recibir por medio del método POST a la evidencia del reporte.
     * @param {HTMLElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLElement} sendReportButton Boton de enviar el reporte.
     * @returns {void} No retorna ningún valor.
     */
    static async sendArchive(archive, containerArchives, archiveItemElement, checkId, spinnerId, savedIconId, deleteEvidenceButtonId, postEvidenceApiURL, riskTypesContainer, sendReportButton) {

        let userLocation = null;
        try {
            userLocation = await ActionReport.getUserLocation();
        } catch (error) {
            renderErrorToast(`${error}`);
            archiveItemElement.remove();
            ActionReport.removeUploadedArchive(archive);
            ActionReport.updateSendReportButton(riskTypesContainer, sendReportButton);
            return;
        }

        //Obtener el UUID del reporte actual
        const reportUUID = ActionReport.getReportUUID();

        //Guardar archivo de evidencia fisicamente en OPFS
        await FileSystemManager.saveFile(reportUUID, archive.name, archive);

        //Leer metadata anterior o crearla para este directorio de reporte
        let metadata = {};
        try {
            const existingMetadataFile = await FileSystemManager.readFile(reportUUID, "metadata.json");
            const text = await existingMetadataFile.text();
            metadata = JSON.parse(text);
        } catch(e) {
            //Si no existe, usamos el objeto vacío creado arriba
            metadata.reportUUID = reportUUID;
            metadata.pendingEvidenceSubmissions = [];
            metadata.discardedEvidencesIds = [];
            metadata.postEvidenceApiURL = postEvidenceApiURL;
        }

        const pendingEvidenceSubmission = {
            filename: archive.name,
            userLocation: userLocation
        }
        
        metadata.pendingEvidenceSubmissions.push(pendingEvidenceSubmission);
        
        //Guardar archivo de metadata físicamente en OPFS
        await FileSystemManager.saveFile(reportUUID, "metadata.json", JSON.stringify(metadata));

        const check = archiveItemElement.querySelector(`#${checkId}`);
        const spinner = archiveItemElement.querySelector(`#${spinnerId}`);
        const savedIcon = archiveItemElement.querySelector(`#${savedIconId}`);
        const deleteEvidenceButton = archiveItemElement.querySelector(`#${deleteEvidenceButtonId}`);

        //Tengo internet?
        if (navigator.onLine) {

            check.classList.add('d-none');
            spinner.classList.remove('d-none');
            savedIcon.classList.add('d-none');

            //Intentar envío normal porque hay internet
            const formData = new FormData();
            formData.append("reportUUID", reportUUID);
            formData.append("evidenceArchive", archive);
            formData.append("userLocation", JSON.stringify(userLocation));

            try {

                const response = await fetch(
                    postEvidenceApiURL,
                    {
                        method: "POST",
                        body: formData
                    }
                );

                if (!response.ok) {
                    throw new Error(`Error al enviar la evidencia: ${response.statusText}`);
                }

                const responseData = await response.json();

                if (!responseData.status) {
                    throw new Error(`Error al enviar la evidencia: ${responseData.message}`);
                }

                const evidenceId = responseData.evidenceId;

                //Actualizar íconos de estado de envío de evidencia
                check.classList.remove('d-none');
                spinner.classList.add('d-none');
                savedIcon.classList.add('d-none');

                //Habilitar botón para permitir eliminar la evidencia ya subida
                deleteEvidenceButton.disabled = false;
                deleteEvidenceButton.addEventListener("click", ActionReport.deleteEvidence.bind(null, archive, reportUUID, evidenceId, containerArchives, archiveItemElement, riskTypesContainer, sendReportButton));

                //Borrar archivo de evidencia del directorio del reporte en OPFS
                await FileSystemManager.deleteFile(reportUUID, archive.name);

                //Actualizar información de evidencia en metadata
                const metadataFile = await FileSystemManager.readFile(reportUUID, "metadata.json");
                const metadata = JSON.parse(await metadataFile.text());
                metadata.pendingEvidenceSubmissions = metadata.pendingEvidenceSubmissions.filter(evidence => evidence.filename !== pendingEvidenceSubmission.filename);
                await FileSystemManager.saveFile(reportUUID, "metadata.json", JSON.stringify(metadata));

            } catch (error) {

                console.error(error);

                if ("serviceWorker" in navigator && "SyncManager" in window && navigator.serviceWorker.controller) {
                    
                    //Registrar un sync para enviar evidencia en segundo plano
                    const registration = await navigator.serviceWorker.ready;
                    await registration.sync.register("sync-reports");

                    renderErrorToast("No se pudo enviar la evidencia. Se enviará en segundo plano cuando haya conexión.");
                
                } else {

                    renderErrorToast("No se pudo enviar la evidencia. Se intentará enviar la próxima vez que ingreses a la app y tengas conexión.");
                }

                //Habilitar botón para permitir eliminar la evidencia ya subida
                deleteEvidenceButton.disabled = false;
                deleteEvidenceButton.addEventListener("click", ActionReport.deleteEvidence.bind(null, archive, reportUUID, null, containerArchives, archiveItemElement, riskTypesContainer, sendReportButton));

                //Actualizar íconos de estado de envío de evidencia
                check.classList.add('d-none');
                spinner.classList.add('d-none');
                savedIcon.classList.remove('d-none');
            }

        } else {

            if ("serviceWorker" in navigator && "SyncManager" in window && navigator.serviceWorker.controller) {
                    
                //Registrar un sync para enviar evidencia en segundo plano
                const registration = await navigator.serviceWorker.ready;
                await registration.sync.register("sync-reports");

                renderErrorToast("No se pudo enviar la evidencia. Se enviará en segundo plano cuando haya conexión.");
            
            } else {

                renderErrorToast("No se pudo enviar la evidencia. Se intentará enviar la próxima vez que ingreses a la app y tengas conexión.");
            }

            //Habilitar botón para permitir eliminar la evidencia ya subida
            deleteEvidenceButton.disabled = false;
            deleteEvidenceButton.addEventListener("click", ActionReport.deleteEvidence.bind(null, archive, reportUUID, null, containerArchives, archiveItemElement, riskTypesContainer, sendReportButton));

            //Actualizar íconos de estado de envío de evidencia
            check.classList.add('d-none');
            spinner.classList.add('d-none');
            savedIcon.classList.remove('d-none');
        }

        //Actualizar el estado del botón de envío del reporte
        ActionReport.updateSendReportButton(riskTypesContainer, sendReportButton);
    }

    /**
     * Método que se encarga de enviar un reporte anónimo al backend, incluyendo sincronización en background en caso de que el usuario no tenga conexión o el servidor no esté disponible.
     * @author jesus.zepeda@unah.hn, cesarmarquez@unah.hn
     * @version 5.0
     * @since 2026/02/28
     * @date 2026/03/20
     * @param {HTMLDivElement} riskTypesContainer Elemento HTML en el que se renderizan o dibujan los tipos de riesgo que puede selecciona el usuario (empledo) para describir su reporte.
     * @param {HTMLTextAreaElement} riskDescriptionTextarea Elemento HTML que representa un textarea en la que el usuario (empleado) escribe la descripción del riesgo a reportar (opcional).
     * @param {HTMLDivElement} riskDescriptionModalCharacterCount Elemento HTML que representa un contador de caracteres para el textarea de la descripción del riesgo.
     * @param {HTMLDivElement} riskDescriptionPreview Elemento HTML que representa la vista previa de la descripción del riesgo.
     * @param {HTMLDivElement} containerArchives Elemento HTML en el que se dibujan o renderizan los archivos que sube el usuario (empleado) como evidencia para el reporte. 
     * @param {string} apiURL La url del endpoint del backend que espera recibir por medio del método POST el reporte con su información.
     * @param {MouseEvent} event Evento del mouse (click) que se dispara cuando el usuario da click sobre el botón de "Enviar reporte".
     * @returns {void} No retorna un valor.
     */
    static async sendReport(riskTypesContainer, riskDescriptionTextarea, riskDescriptionModalCharacterCount, riskDescriptionPreview, containerArchives, apiURL, event) {

        const selectedRiskTypes = riskTypesContainer.querySelectorAll("input[type='checkbox']:checked");

        if (selectedRiskTypes.length == 0 || selectedRiskTypes.length > 3) {

            renderErrorToast("Debes selecionar mínimo de 1 y un máximo de 3 tipos de riesgo.");
            return;
        }

        const selectedRiskTypesValues = [];
        selectedRiskTypes.forEach(selectedRiskType => selectedRiskTypesValues.push(parseInt(selectedRiskType.value)));

        //TODO: Agregar validación de descripción de riesgo
        const riskDescription = riskDescriptionTextarea.value;

        if (ActionReport.getUploadedArchives().length === 0) {
            renderErrorToast("Al menos debe haber una evidencia!");
            return;
        }

        const sendReportButton = event.target;
        sendReportButton.disabled = true;

        let userLocation = null;
        try {
            userLocation = await ActionReport.getUserLocation();
        } catch (error) {
            renderErrorToast(`${error}. Intente de nuevo.`);
            sendReportButton.disabled = false;
            return;
        }

        const reportUUID = ActionReport.getReportUUID();

        const metadataFile = await FileSystemManager.readFile(reportUUID, "metadata.json");
        const metadata = JSON.parse(await metadataFile.text());

        const reportSubmissionInformation = {
            uuid: reportUUID,
            riskTypes: selectedRiskTypesValues,
            riskDescription: riskDescription,
            userLocation: userLocation,
            discardedEvidencesIds: metadata.discardedEvidencesIds,
            apiURL: apiURL
        };
        
        await FileSystemManager.saveFile(reportUUID, "report.json", JSON.stringify(reportSubmissionInformation));

        riskTypesContainer.querySelectorAll("input[type='checkbox']:checked").forEach(riskTypeCheckbox => riskTypeCheckbox.checked = false);
        riskDescriptionTextarea.value = "";
        riskDescriptionModalCharacterCount.innerText = "";
        riskDescriptionPreview.innerText = "";
        ActionReport.resetUploadedArchives();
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
        
        //Tengo internet?
        if (navigator.onLine) {

            //Intentar envío normal porque hay internet
            try {

                const reportPostApiURL = reportSubmissionInformation.apiURL;
                delete reportSubmissionInformation.apiURL;

                const response = await fetch(
                    reportPostApiURL,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(reportSubmissionInformation)
                    }
                );

                if (!response.ok) {

                    throw new Error(`Error al enviar el reporte: ${response.statusText}`);
                }

                const responseData = await response.json();

                if (!responseData.status) {

                    throw new Error(`Error al enviar el reporte: ${responseData.message}`);
                }

                const reportId = responseData.idReport;
                console.log(`Reporte enviado correctamente con id: ${reportId}`);

                //Borrar la carpeta del reporte en el sistema de archivos
                await FileSystemManager.deleteDirectory(reportUUID);

                renderSuccessModal("¡Éxito!", "Tu reporte se ha enviado exitosamente.");

            } catch (error) {

                console.error(error);

                if ("serviceWorker" in navigator && "SyncManager" in window && navigator.serviceWorker.controller) {
                    
                    //Registrar un sync para enviar reporte en segundo plano
                    const registration = await navigator.serviceWorker.ready;
                    await registration.sync.register("sync-reports");

                    renderSuccessModal("¡Reporte guardado!", "No se pudo enviar el reporte en este momento, pero se enviará en segundo plano cuando haya conexión.");
                
                } else {

                    renderSuccessModal("¡Reporte guardado!", "No se pudo enviar el reporte en este momento, pero se enviará la próxima vez que ingreses a la app y tengas conexión.");
                }
            }
            
        } else {

            if ("serviceWorker" in navigator && "SyncManager" in window && navigator.serviceWorker.controller) {
                    
                //Registrar un sync para enviar reporte en segundo plano
                const registration = await navigator.serviceWorker.ready;
                await registration.sync.register("sync-reports");

                renderSuccessModal("¡Reporte guardado!", "No se pudo enviar el reporte en este momento, pero se enviará en segundo plano cuando haya conexión.");
            
            } else {

                renderSuccessModal("¡Reporte guardado!", "No se pudo enviar el reporte en este momento, pero se enviará la próxima vez que ingreses a la app y tengas conexión.");
            }
        }
    }

    /**
     * Método que se encarga de borrar una evidencia si aun el usuario no ha enviado el reporte.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/09
     * @date 2026/03/20
     * @param {File} archive El archivo de la evidencia que se desea borrar. 
     * @param {string} reportUUID El UUID del reporte.
     * @param {string} evidenceId El id de la evidencia que se desea borrar.
     * @param {HTMLDivElement} containerArchives El contenedor en el DOM de las evidencias.
     * @param {HTMLDivElement} archiveItemElement El elemento en el DOM de la evidencia que se desea borrar.
     * @param {HTMLDivElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLElement} sendReportButton Boton de enviar el reporte.
     * @param {MouseEvent} event Evento del mouse (click) que se dispara cuando el usuario da click sobre el botón de "X" de eliminar evidencia.
     * @returns {void} No retorna un valor.
     */
    static async deleteEvidence(archive, reportUUID, evidenceId, containerArchives, archiveItemElement, riskTypesContainer, sendReportButton, event) {

        if (evidenceId) {
            //Si evidenceId no es nulo, es porque la evidencia a borrar ya se envió al backend
            //Por lo tanto, la evidencia no está como pendiente en el metadata.json y el archivo de la evidencia no existe en el sistema de archivos
            //Lo que se debe hacer es agregar el id de la evidencia a borrar en el arreglo discardedEvidencesIds del metadata.json
            const metadataFile = await FileSystemManager.readFile(reportUUID, "metadata.json");
            const metadata = JSON.parse(await metadataFile.text());
            metadata.discardedEvidencesIds.push(evidenceId);
            await FileSystemManager.saveFile(reportUUID, "metadata.json", JSON.stringify(metadata));
            
        } else {
            //Si evidenceId es nulo, es porque la evidencia a borrar no se ha enviado al backend
            //Por lo tanto, la evidencia está como pendiente en el metadata.json y el archivo de la evidencia existe en el sistema de archivos
            //Lo que se debe hacer es borrar el archivo de la evidencia del sistema de archivos y eliminar la evidencia del arreglo evidences pendientes de envío del metadata.json
            //Para que no se envie al backend ya sea en primer plano o segundo plano
            await FileSystemManager.deleteFile(reportUUID, archive.name);

            const metadataFile = await FileSystemManager.readFile(reportUUID, "metadata.json");
            const metadata = JSON.parse(await metadataFile.text());
            metadata.pendingEvidenceSubmissions = metadata.pendingEvidenceSubmissions.filter(pendingEvidenceSubmission => pendingEvidenceSubmission.filename !== archive.name);
            await FileSystemManager.saveFile(reportUUID, "metadata.json", JSON.stringify(metadata));
        }

        ActionReport.removeUploadedArchive(archive);
        containerArchives.removeChild(archiveItemElement);
        ActionReport.updateSendReportButton(riskTypesContainer, sendReportButton);
    }

    /**
     * Método que se encarga de actualizar el estado del botón de enviar reporte.
     * @author jesus.zepeda@unah.hn
     * @version 2.0
     * @since 2026/03/20
     * @date 2026/03/21
     * @param {HTMLElement} riskTypesContainer Elemento del formulario donde se muestran los tipos de riesgo.
     * @param {HTMLButtonElement} sendReportButton Boton de enviar el reporte.
     */
    static updateSendReportButton(riskTypesContainer, sendReportButton) {
        const selectedCheckboxes = [...riskTypesContainer.querySelectorAll('input[type="checkbox"]:checked')];
        const selectedCheckboxesCount = selectedCheckboxes.length;
        if (selectedCheckboxesCount > 0 && selectedCheckboxesCount <= 3 && ActionReport.getUploadedArchives().length > 0) {
            sendReportButton.disabled = false;
        } else {
            sendReportButton.disabled = true;
        }
    }
}

export default ActionReport;