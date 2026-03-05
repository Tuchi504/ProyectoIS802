/**
 * Clase que se encarga de validar el campo de descripcion del reporte asi como identificar los tipos de archivos que suba el empleado
 * @author cesarmarquez@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 */
class ValidatorReport {

    /**
     * Metodo que se encarga de verificar que el archivo sea de imagenes tipo jpg,jpeg o png
     * @author cesarmarquez@unah.hn , jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static img_format(text="") {

        if(`${text}`.match(/.+\.(jpe?g|png)$/)){
        
            return true;
        }
        return false;
    }

    /**
     * Metodo que se encarga de verificar que el archivo sea de tipo video, siendo lo esperado mp4 o mov(iPhone)
     * @author cesarmarquez@unah.hn , jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static vid_format(text="") {

        if(`${text}`.match(/.+\.(mp4)$/)||`${text}`.match(/.+\.(mov)$/)){
            
            return true;
        }
        return false;
    }

        /**
     * Metodo que se encarga de verificar que el archivo sea de tipo audio, siendo lo esperado mp3 o wav(iPhone)
     * @author cesarmarquez@unah.hn , jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {String} text el nombre del archivo
     * @return {Boolean} Retorna true si la terminacion es la deseada, caso contrario devuelve false
     */
    static aud_format(text="") {

        if(`${text}`.match(/.+\.(mp3)$/)||`${text}`.match(/.+\.(wav)$/)){
            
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

export default ValidatorReport;