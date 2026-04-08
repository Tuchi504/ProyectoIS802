
/**
 * Función que valida si un título es válido.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/24
 * @date 2026/03/24
 * @param {string} title Título a validar.
 * @returns {boolean} True si el título es válido, false en caso contrario.
 */
const isTitle = (title) => {

    if (title.length < 10 || title.length > 50) {
        return false;
    }
    
    const regex = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s.,\-:\(\)#/]+$/;
    return regex.test(title);
}

/**
 * Función que valida si una descripción es válida.
 * @author jesus.zepeda@unah.hn
 * @version 2.0
 * @since 2026/03/24
 * @date 2026/03/25
 * @param {string} description Descripción a validar.
 * @returns {boolean} True si la descripción es válida, false en caso contrario.
 */
const isDescription = (description, maxLength=255) => {

    if (description.length < 10 || description.length > maxLength) {
        return false;
    }
    const regex = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s.,\-:()\n\r#]+$/;
    return regex.test(description);
}

/**
 * Función que valida si un ID es numérico.
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/24
 * @date 2026/03/24
 * @param {string} id ID a validar.
 * @returns {boolean} True si el ID es numérico, false en caso contrario.
 */
const isNumericId = (id) => {
    const regex = /^[0-9]+$/;
    return regex.test(id);
}

export { isTitle, isDescription, isNumericId };