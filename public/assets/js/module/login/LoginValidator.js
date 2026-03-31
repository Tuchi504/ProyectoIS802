/**
 * Clase que se encarga de validar los datos de entrada en el formulario de inicio de sesión.
 * @author jesus.zepeda@unah.hn, jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 */
class LoginValidator {

    /**
     * Método que sanitiza el valor de un campo de entrada, eliminando espacios en blanco al inicio y al final.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {HTMLInputElement} inputElement El campo de entrada que se desea sanitizar.
     * @returns {void} No retorna ningún valor. 
     */
    static sanitizeInput(inputElement) {
        inputElement.value = inputElement.value.trim();   
    }

    /**
     * Método que valida si el valor de un campo de entrada es un correo electrónico válido.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28
     * @param {string} inputValue El valor del campo de entrada que se desea validar como correo electrónico.
     * @returns {boolean} Retorna true si el valor es un correo electrónico válido, false en caso contrario.
     */
    static isEmail(inputValue) {
        const regex = /^(?!.*\.\.)([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
        return regex.test(inputValue);
    }

    /**
     * Método que valida si el valor de un campo de entrada no está vacío.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @date 2026/02/28 
     * @param {string} inputValue El valor del campo de entrada que se desea validar como no vacío. 
     * @returns {boolean} Retorna true si el valor no es una cadena vacía, false en caso contrario.
     */
    static isNotEmpty(inputValue) {
        return inputValue !== "";
    }
}

export { LoginValidator };