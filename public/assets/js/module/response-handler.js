/**
 * Función para manejar la respuesta del login
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 * @param {Response} response La respuesta HTTP del servidor.
 * @return {Promise<void>} Una promesa que se resuelve cuando se ha manejado la respuesta.
 */
const handleLoginResponse = async (response) => {

    if (response.ok) {

        const data = await response.json();

        //Manejar la respuesta exitosa
        console.log("Login exitoso:", data);

    } else {
        //Manejar la respuesta de error
        console.error("Error en el login:", response.status, response.statusText);
    }
}

export { handleLoginResponse };