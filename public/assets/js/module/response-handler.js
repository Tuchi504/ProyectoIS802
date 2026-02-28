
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