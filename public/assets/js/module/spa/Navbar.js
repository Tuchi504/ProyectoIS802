
class Navbar extends HTMLElement {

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
    
    disconnectedCallback() {
        document.removeEventListener("spa-route-changed", this.routeListener);
    }
    
    updateActiveState(currentPath) {
        this.querySelectorAll(".nav-link").forEach(link => {
            const href = link.getAttribute("href");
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

const registerNavbar = () => {
    
    customElements.define('spa-navbar', Navbar);
}

export { registerNavbar };
