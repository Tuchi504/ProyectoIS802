/**
 * Clase Navbar que representa la barra de navegación de la SPA.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 4.0
 * @since 2026/03/13
 * @date 2026/04/09
 */
class Navbar extends HTMLElement {

    /**
     * Método que se ejecuta cuando el web component se monta en el DOM.
     */
    async connectedCallback() {

        const navBarMode = this.getAttribute("data-navbar-mode");
        this.logoutButtonId = this.getAttribute("data-logout-button-id");
        this.apiLogout = this.getAttribute("data-api-url-logout");
        this.userRoles = await this.getUserRoles();

        // Si el atributo de modo del navbar es público, se renderiza el navbar público.
        if (navBarMode && navBarMode === "public") {

            this.innerHTML = `
<nav class="navbar navbar-expand-lg bg-black fixed-top shadow-sm">
    <div class="container-fluid">
        <a class="navbar-brand text-white fw-bold d-flex align-items-center gap-2" href="/home">
            <img src="/assets/img/siviso128-128.png" alt="SIVISO Logo" width="30" height="30" class="rounded">
            SIVISO
        </a>
        <button class="navbar-toggler navbar-dark" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav me-auto">
                <a class="nav-link text-white" href="/home" data-spa-link="true">Inicio</a>
                <a class="nav-link text-white" href="/report-form" data-spa-link="true">Reportar Riesgo</a>
                <a class="nav-link text-white" href="/help" data-spa-link="true">Ayuda</a>
            </div>
            ${window.location.pathname === ("/login" || "/login/" || "/login/index.php") ? "" : "<div class='navbar-nav ms-auto mt-2 mt-lg-0'><a class='btn btn-primary btn-sm px-4' href='/login'>Iniciar sesión</a></div>"}
        </div>
    </div>
</nav>
            `;
            // Se agrega el escuchador de eventos para el cambio de rutas para la SPA del componente público del sistema
            this.routeListener = (event) => this.updateActiveState(event.detail.path);
            document.addEventListener("spa-route-changed", this.routeListener);
            
            this.updateActiveState(window.location.pathname);

            // Si el atributo de modo del navbar es privado, se renderiza el navbar privado.
        } else if (navBarMode && navBarMode === "private") {

            this.userRoles = await this.getUserRoles();

            //TODO: Implementar lógica de renderizado condicional de los enlaces del navbar
            this.innerHTML = `
<nav class="navbar navbar-expand-xl bg-black fixed-top shadow-sm">
    <div class="container-fluid">
        <a class="navbar-brand text-white fw-bold d-flex align-items-center gap-2" href="/">
            <img src="/assets/img/siviso128-128.png" alt="SIVISO Logo" width="30" height="30" class="rounded">
            SIVISO
        </a>
        <button class="navbar-toggler navbar-dark" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav me-auto">
                ${this.userRoles.includes("Analista de estadísticas") ? `<a class="nav-link text-white" href="/dashboard">Dashboard</a>` : ""}
                ${this.userRoles.includes("Revisor de reportes anónimos") ? `<a class="nav-link text-white" href="/reports">Reportes anónimos</a>` : ""}
                ${this.userRoles.includes("Analista de casos") ? `<a class="nav-link text-white" href="/cases-analyst">Casos de riesgos ocupacionales</a>` : ""}
                ${this.userRoles.includes("Administrador de usuarios y roles") ? `<a class="nav-link text-white" href="/admin-user">Administrar usuarios</a>` : ""}
            </div>
            <div class="navbar-nav ms-auto mt-2 mt-lg-0 gap-3">
                <a class="btn btn-primary btn-sm px-4" href="#">Ver perfil</a>
                <button id="${this.logoutButtonId}" class="btn btn-primary btn-sm px-4">Cerrar sesión</button>
            </div>
        </div>
    </div>
</nav>
            `;

            // Se agrega el escuchador de eventos para el botón de cerrar sesión.
            if (this.logoutButtonId !== null && this.apiLogout !== null) {
                const logoutButton = this.querySelector(`#${this.logoutButtonId}`);

                if (logoutButton) {

                    logoutButton.addEventListener("click", this.logout.bind(null, this.apiLogout));
                }
            }
        }
    }
    
    /**
     * Método que se ejecuta cuando el web component se desmonta del DOM.
     * Remueve el escuchador de eventos del cambio de ruta.
     */
    disconnectedCallback() {
        document.removeEventListener("spa-route-changed", this.routeListener);
    }
    
    /**
     * Actualiza el estado activo de los enlaces de la barra de navegación.
     * @param {string} currentPath Ruta actual.
     */
    updateActiveState(currentPath) {
        this.querySelectorAll(".nav-link").forEach(link => {
            const href = link.getAttribute("href");
            //Si la ruta actual es igual al href del enlace o si la ruta actual es la raíz y el href es el formulario de reporte, se marca como activo
            if (href === currentPath || (currentPath === "/" && href === "/report-form")) {
                link.classList.add("active");
                link.style.textDecoration = "underline";
            } else {
                link.classList.remove("active");
                link.style.textDecoration = "none";
            }
        });
    }

    /**
     * Método que obtiene los roles del usuario actual (iniciado sesión.)
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/04/09
     * @date 2026/04/09
     * @returns {Promise<Array<string>>} Array con los roles del usuario.
     */
    async getUserRoles() {
        
        try {
            const response = await fetch("/api/user-roles/get/");

            if (!response.ok) {
                throw new Error(`Error al obtener los roles del usuario: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (!responseData.status) {
                throw new Error(`Error al obtener los roles del usuario: ${responseData.message}`);
            }

            const roles = responseData.roles;

            return roles;
        } catch (error) {
            console.error(error);
            return [];
        }
    }

    /**
     * Método que cierra la sesión del usuario.
     * @author jesus.zepeda@unah.hn
     * @version 1.0
     * @since 2026/03/25
     * @date 2026/03/25
     * @param {string} apiLogout URL de la API para cerrar sesión.
     */
    async logout(apiLogout) {

        try {
            const response = await fetch(
                apiLogout,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error(`Error al cerrar sesión: ${response.status} ${response.statusText}`);
            }

            const responseData = await response.json();

            if (responseData.status) {

                window.location.href = "/login"
            }
        } catch (error) {
            console.error(error);
        }
    }
}

/**
 * Registra el web component Navbar en el DOM.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 2.0
 * @since 2026/03/13
 * @date 2026/03/23
 */
const registerNavbar = () => {
    
    customElements.define('custom-navbar', Navbar);
}

export { registerNavbar };
