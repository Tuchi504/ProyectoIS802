/**
 * Clase que se encarga de validar el campo de descripción del reporte así como identificar los tipos de archivos que suba el empleado
 * @author cesarmarquez@unah.hn, jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 2.0
 * @since 2026/02/28
 * @date 2026/03/05
 */
class ReportValidator {

    /**
     * Método que se encarga de detectar codigo malicioso en el campo de texto descripcion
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