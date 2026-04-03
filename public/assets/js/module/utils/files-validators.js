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
 * @param {File} archive archivo que subió el usuario
 * @return {Promise<int>} promesa que contiene la duración del video en seg
 */
const getVideoDuration = (archive) => {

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
};

/**
 * Método que se encarga de renderizar cada una de las imagenes que suba el usuario
 * se llama a una promesa ya que las imagenes al tener que renderizarse no se hara de inmediato
 * para que el navegador pueda renderizar la imagen necesitara acceder a la memoria ram  
 * a ese acceso a la memoria lo manejaremos con una url que sera la fuente asociada a la imagen
 * una vez renderizada la imagen se obtienen sus dimensiones y se descarta la url para que no siga consumiendo memoria
 * @author cesarmarquez@unah.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 * @param {File} archive archivo que subió el usuario
 * @return {Promise<object>} promesa que contiene un objeto que tiene la anchura y altura de la imagen
 */
const getDimensions = (archive) => { 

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
};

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
const getAudioDuration = (archive) => {

    return new Promise((resolve) => {

        const url = URL.createObjectURL(archive);

        const audio = new Audio();
        
        audio.onloadedmetadata = () => {
            window.URL.revokeObjectURL(audio.src);
            resolve(audio.duration); 
        };
        audio.src = url;
    });
};

/**
 * Método que se encarga de verificar que el archivo sea de tipo documento, siendo lo esperado pdf, doc, docx, txt o odf
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/03/05
 * @date 2026/03/30
 * @param {String} text el nombre del archivo
 * @return {Boolean} Retorna true si la terminación es la deseada, caso contrario devuelve false
 */
const file_format = (text="") => {

    const regex = /^.+\.(pdf|doc|docx|txt|odf)$/;

    return regex.test(text);
};

/**
 * Método que se encarga de verificar que el archivo sea de imágenes tipo jpg, jpeg, png o webp
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 * @param {String} text el nombre del archivo
 * @return {Boolean} Retorna true si la terminación es la deseada, caso contrario devuelve false
 */
const img_format = (text="") =>{

    const regex = /^.+\.(jpg|jpeg|png|webp)$/;
    return regex.test(text);
};

/**
 * Método que se encarga de verificar que el archivo sea de tipo video, siendo lo esperado mp4, webm o mov(iPhone)
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 * @param {String} text el nombre del archivo
 * @return {Boolean} Retorna true si la terminación es la deseada, caso contrario devuelve false
 */
const vid_format = (text="") => {

    const regex = /^.+\.(mp4|webm|mov)$/;
    return regex.test(text);
};

/**
 * Método que se encarga de verificar que el archivo sea de tipo audio, siendo lo esperado mp3, aac, ogg, m4a, wav o amr
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/25
 * @param {String} text el nombre del archivo
 * @return {Boolean} Retorna true si la terminación es la deseada, caso contrario devuelve false
 */
const aud_format = (text="") => {

    const regex = /^.+\.(mp3|aac|ogg|m4a|wav|amr|mp4)$/;
    return regex.test(text);
};

const validateDocumentFile = (file) => {
    
    if (!file_format(file.name)) return { isValid: false, message: "El archivo no es de tipo documento." };
    if (file.size > 20 * 1024 * 1024) return { isValid: false, message: "El archivo excede el tamaño máximo permitido." };
    
    return { isValid: true };
};

const validateImageFile = async (file) => {

    if (!img_format(file.name)) return { isValid: false, message: "El archivo no es de tipo imagen." };
    if (file.size > 20 * 1024 * 1024) return { isValid: false, message: "El archivo excede el tamaño máximo permitido." };

    const dimensions = await getDimensions(file);
    if (dimensions.widthimg < 640 || dimensions.heightimg < 480) return { isValid: false, message: "La imagen no cumple con las dimensiones mínimas." };
    if (dimensions.widthimg > 4000 || dimensions.heightimg > 3000) return { isValid: false, message: "La imagen no cumple con las dimensiones máximas." };
    
    return { isValid: true };
};

const validateVideoFile = async (file) => {

    if (!vid_format(file.name)) return { isValid: false, message: "El archivo no es de tipo video." };
    if (file.size > 50 * 1024 * 1024) return { isValid: false, message: "El archivo excede el tamaño máximo permitido." };
    
    const duration = await getVideoDuration(file);
    if (duration > 60) return { isValid: false, message: "El video excede la duración máxima permitida." };
    
    return { isValid: true };
};

const validateAudioFile = async (file) => {

    if (!aud_format(file.name)) return { isValid: false, message: "El archivo no es de tipo audio." };
    if (file.size > 15 * 1024 * 1024) return { isValid: false, message: "El archivo excede el tamaño máximo permitido." };
    
    const duration = await getAudioDuration(file);
    if (duration > 60) return { isValid: false, message: "El audio excede la duración máxima permitida." };
    
    return { isValid: true };
};

export { validateDocumentFile, validateImageFile, validateVideoFile, validateAudioFile };