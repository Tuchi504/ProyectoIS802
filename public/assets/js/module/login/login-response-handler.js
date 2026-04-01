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

    if (data.status === true) {
        const routes = {
            "Administrador de usuarios y roles": "/admin-user",
            "Revisor de reportes anónimos": "/reports",
            "Analista de casos de riesgos ocupacionales": "/cases-analyst"
        }
        const rol = data.roles[0];

        if (routes[rol]) {
            window.location.href = routes[rol];
        } else {
            window.location.href = "index.html";
           
        }
    } else {
        alert("Error " + data.message);
    }
}
}

export { handleLoginResponse };