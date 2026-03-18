/**
 * Petición asíncrona GET que recoge los roles existentes.
 * Basado en ejempl de Fetch API de MDN.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2026/03/17
 * @since 2026/03/17
 */

async function getRoles() {

    const url = "../../../../api/users/get/roles/index.php";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error(error.message);
    }
}

export {getRoles};