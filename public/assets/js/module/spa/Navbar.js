/**
 * Clase Navbar que representa la barra de navegación de la SPA.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 2.0
 * @since 2026/03/13
 * @date 2026/03/14
 */
class Navbar extends HTMLElement {

    /**
     * Método que se ejecuta cuando el web component se monta en el DOM.
     */
    connectedCallback() {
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
                <a class="nav-link text-white" href="/home">Inicio</a>
                <a class="nav-link text-white" href="/report-form">Reportar Riesgo</a>
                <a class="nav-link text-white" href="/help">Ayuda</a>
            </div>
            <div class="navbar-nav ms-auto mt-2 mt-lg-0">
                <a class="btn btn-primary btn-sm px-4" href="/login" data-external="true">Iniciar sesión</a>
            </div>
        </div>
    </div>
</nav>
        `;
        
        this.routeListener = (event) => this.updateActiveState(event.detail.path);
        document.addEventListener("spa-route-changed", this.routeListener);
        
        this.updateActiveState(window.location.pathname);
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
}

/**
 * Registra el web component Navbar en el DOM.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 1.0
 * @since 2026/03/13
 * @date 2026/03/13
 */
const registerNavbar = () => {
    
    customElements.define('spa-navbar', Navbar);
}

export { registerNavbar };
