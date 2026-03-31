import { LoginValidator } from "../login/LoginValidator.js";

/**
 * Clase basada en el validador de inicio de sesión con métodos agregados
 * para la validación de nombres.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @since 2026/03/29
 * @date 2026/03/29
 * 
 */
class RegisterValidator extends LoginValidator {   

    /**
     * Método que valida que un nombre sea válido en español, SIN LÍMITE DE TAMAÑO.
     * Acepta espacios en blanco (por nombres como "María De Los Ángeles"). 
     * @param {String} nameString Una cadena de nombre.
     * @returns {Boolean} Solo retorna verdadero si el nombre es válido. 
     */
    static isValidName(nameString) {
        return /^[a-zA-ZÑñáéíóúÁÉÍÓÚüÜ\s]*$/.test(nameString.trim());
    } 

    /**
     * Método que manipula su entrada, * dando formato válido a las mayúsculas de un nombre.
     * Acepta espacios en blanco.
     * @param {String} nameString 
     * @returns {String} La cadena con mayúsculas correctas. 
     */
    static capitalizeCorrectly(nameString) {

        let splitString = nameString.split(" ");
        
        for (let i = 0; i < splitString.length; i++) {
            
            splitString[i] = splitString[i].charAt(0).toUpperCase() + splitString[i].slice(1).toLowerCase();  
        }
        
        let correctedString = splitString.join(" ");
        return correctedString;
    }

    /**
     * Clase que contiene el flujo de validaciones del registro
     * @author ariel.teruel@unah.hn
     * @version 2.0
     * @since 2026/03/18
     * @data 2026/03/29
     * 
     * @param {HTMLInputElement} email Correo 
     * @param {HTMLInputElement} pass Contraseña
     * @param {HTMLInputElement} fname Primer nombre
     * @param {HTMLInputElement} mname Segundo nombre, puede estar vacío
     * @param {HTMLInputElement} sname Primer apellido
     * @param {HTMLInputElement} ssname Segundo apellido, puede estar vacío
     * @returns {Object} Un objeto con un arreglo de datos validados llamado "data", y un arreglo con información de los errores, llamado "errors".
     */
    static validateData(email, pass, fname, mname, sname, ssname) {
        
        const errores = [];
        
        // ESTA NO ES UNA FUNCIÓN PURA
        RegisterValidator.sanitizeInput(email);
        RegisterValidator.sanitizeInput(fname);
        RegisterValidator.sanitizeInput(mname);
        RegisterValidator.sanitizeInput(sname);
        RegisterValidator.sanitizeInput(ssname);

        if (!RegisterValidator.isEmail(email.value)) {
            errores.push("El correo electrónico no es válido.");
            email.classList.add("is-invalid");
        }

        if (!RegisterValidator.isNotEmpty(pass.value)) {
            errores.push("La contraseña no puede estar vacía.");
            pass.classList.add("is-invalid");
        }

        if (!RegisterValidator.isNotEmpty(fname.value)) {
            errores.push("El primer nombre no puede estar vacío.");
            fname.classList.add("is-invalid");
        }

        if (!RegisterValidator.isNotEmpty(sname.value)) {
            errores.push("El primer apellido no puede estar vacío.");
            sname.classList.add("is-invalid");
        }

        let names = [fname, mname, sname, ssname];
        for (let i = 0; i < names.length; i++) {
            if (RegisterValidator.isValidName(names[i].value)) {

                names[i].value = RegisterValidator.capitalizeCorrectly(names[i].value);
            } else {

                switch (i) {
                    case 0:
                       errores.push("Ingresó un valor inválido para el primer nombre.");
                       break;
                    case 1: 
                       errores.push("Ingresó un valor inválido para el segundo nombre.");
                       break;
                    case 2:
                       errores.push("Ingresó un valor inválido para el primer apellido.");
                       break;
                    case 3:
                       errores.push("Ingresó un valor inválido para el segundo apellido.");
                       break;
                }
            }
        }

        email.value = email.value.toLowerCase();

        return {
            data: [email, pass, names[0].value, names[1].value, names[2].value, names[3].value],
            errors: errores
        };
    }
}

export { RegisterValidator };