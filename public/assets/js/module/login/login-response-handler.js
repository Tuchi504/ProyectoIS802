/**
 * Función para manejar la respuesta del login
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 * @param {Response} response La respuesta HTTP del servidor.
 */
const handleLoginResponse = async (response) => {

    if (response.ok) {
    const data = await response.json();

    if (data.status === true) {
        const routes = {
            "Administrador de usuarios y roles": "/admin-user",
            "Revisor de reportes anónimos": "/reports",
            "Analista de casos": "/cases-analyst",
            "Analista de estadísticas": "/dashboard"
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