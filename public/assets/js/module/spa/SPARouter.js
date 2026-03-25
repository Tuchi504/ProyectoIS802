/**
 * Clase que maneja el enrutamiento de la SPA utilizando History API.
 * @author jesus.zepeda@unah.hn, cesar.hernandez@unah.hn
 * @version 2.0
 * @since 2026/03/13
 * @date 2026/03/14
 * @see https://developer.mozilla.org/en-US/docs/Web/API/History_API
 */
class SPARouter {

    /**
     * Constructor del enrutador SPA.
     * @param {Object} routes Objeto con las rutas de la SPA.
     * @param {string} defaultRoute Ruta por defecto de la SPA, por defecto es "/report-form".
     */
    constructor(routes, defaultRoute = "/report-form") {
        this.routes = routes;
        this.defaultRoute = defaultRoute;
        this.currentCleanup = null;
        //Evento que se dispara cuando el usuario navega entre rutas usando el historial del navegador
        window.addEventListener("popstate", () => this.handleRoute());
        //Evento personalizado que se dispara cuando se navega a una ruta de la SPA
        document.addEventListener("spa-navigate", () => this.handleRoute());
        
        //Evento que se dispara cuando el usuario hace clic en un enlace
        document.body.addEventListener("click", (event) => {

            //Obtener el enlace más cercano al elemento que disparó el evento
            const link = event.target.closest("a");

            //Si es un enlace de la aplicación
            if (link && link.href.startsWith(window.location.origin)) {
                
                //Si es un enlace no de la SPA sino de otras partes que son MPA
                if (link.dataset.external === "true" || link.target === "_blank") {
                    return;
                }
                //Prevenir el comportamiento por defecto del enlace
                event.preventDefault();

                const path = link.getAttribute("href");
                
                //Si la ruta es la misma que la actual, no hacer nada
                if (path === window.location.pathname) return;

                history.pushState(null, "", path);
                this.handleRoute();
            }
        });
    }

    /**
     * Maneja la ruta actual de la SPA.
     * @returns {Promise<void>}
     */
    handleRoute = async () => {

        //Obtener ruta actual
        let path = window.location.pathname;

        //Pasar a ruta por defecto (la del formulario de reporte) si estamos en "/"
        if (path === "/") {
            history.replaceState(null, "", this.defaultRoute);
            path = this.defaultRoute;
        }

        //Obtener la ruta de las rutas definidas
        const route = this.routes[path];
        
        //Si no es ruta SPA, redirigimos a la ruta por defecto
        if (!route) {
            history.replaceState(null, "", this.defaultRoute);
            this.handleRoute();
            return;
        }

        //Cerrar el navbar si está abierto
        const navbarCollapse = document.querySelector('#navbarNavAltMarkup');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }

        const appContainer = document.querySelector("main#app-container");

        //Ajustar el contenedor según la ruta (si es landing page o formulario de reporte)
        if (path === "/" || path === "/report-form") {
            appContainer.classList.add("container-fluid");
            appContainer.classList.add("d-flex");
            appContainer.classList.add("flex-column");
            appContainer.classList.add("justify-content-center");
            appContainer.classList.add("align-items-center");
            appContainer.classList.add("py-2");
        } else {
            appContainer.classList.remove("container-fluid");
            appContainer.classList.remove("d-flex");
            appContainer.classList.remove("flex-column");
            appContainer.classList.remove("justify-content-center");
            appContainer.classList.remove("align-items-center");
            appContainer.classList.remove("py-2");
        }

        //Llamar a la función de limpieza de la vista actual
        if (this.currentCleanup) {
            try {
                this.currentCleanup();
            } catch (error) {
                console.error("Error al borrar la vista:", error);
            }
        }
        
        //Limpiar CSS de la vista actual
        const cssLinks = document.querySelectorAll('link[data-spa-view="true"]');
        cssLinks.forEach(link => {
            link.remove();
        });

        //Limpiar contenedor
        appContainer.innerHTML = "";

        try {
            //Cargar css nuevo creando un elemento <link ...> dinámicamente
            if (route.css) {
                const link = document.createElement("link");
                link.rel = "stylesheet";
                link.href = route.css;
                link.dataset.spaView = "true";
                //Insertando en el head
                document.head.appendChild(link);
            }

            //Cargando vista junto con su funcionalidad en JS
            const viewLoader = await route.viewLoader();
            this.currentCleanViewFunction = viewLoader.cleanView;
            await viewLoader.mountView(appContainer);

            //Disparar evento personalizado de cambio de ruta o vista de la SPA
            document.dispatchEvent(new CustomEvent("spa-route-changed", { detail: { path } }));

        } catch (error) {
            console.error(`Error al cargar la ruta ${path}:`, error);
            appContainer.innerHTML = `<div class="alert alert-danger m-3">Error al cargar la vista.</div>`;
        }
    }
}

export default SPARouter;
