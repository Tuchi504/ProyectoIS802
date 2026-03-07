/**
 * Clase que se encarga de validar el campo de descripcion del reporte asi como identificar los tipos de archivos que suba el empleado
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 */
class ReportValidator {

    /**
     * Metodo que se encarga de verificar que el archivo sea de tipo documento, siendo lo esperado pdf, doc, docx, txt o odf
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/03/05
     * @date 2026/03/05
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static file_format(text="") {

        if(`${text}`.match(/.+\.(pdf|doc|docx|txt|odf)$/)){
            
            return true;
        }
        return false;
    }

    /**
     * Metodo que se encarga de verificar que el archivo sea de imagenes tipo jpg, jpeg, png o webp
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static img_format(text="") {

        if (`${text}`.match(/.+\.(jpg|jpeg|png|webp)$/)) {
            return true;
        }
        return false;
    }

    /**
     * Metodo que se encarga de verificar que el archivo sea de tipo video, siendo lo esperado mp4, webm o mov(iPhone)
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static vid_format(text="") {

        if(`${text}`.match(/.+\.(mp4|webm|mov)$/)){
            
            return true;
        }
        return false;
    }

        /**
     * Metodo que se encarga de verificar que el archivo sea de tipo audio, siendo lo esperado mp3, aac, ogg, m4a, wav o amr
     * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
     * @version 2.0
     * @since 2026/02/28
     * @date 2026/03/05
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static aud_format(text="") {

        if(`${text}`.match(/.+\.(mp3|aac|ogg|m4a|wav|amr)$/)){
            
            return true;
        }
        return false;
    }

    /**
     * Metodo que se encarga de detectar codigo malicioso en el campo de texto descripcion
     * @author cesarmarquez@unah.hn , jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {String} text valor que contenga el textarea del formulario
     * @return {Boolean} Retorna true si hay patrones de texto que coincidan con codigo malicioso, caso contrario false
     */
    static html_format(text="") {

        if(`${text}`.match(/<[^>]+>/)){

            return true;
        }
        return false;
    }
}

export default ReportValidator;