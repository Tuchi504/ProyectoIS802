class SPARouter {

    constructor(routes, defaultRoute) {
        this.routes = routes;
        this.defaultRoute = defaultRoute;
        this.currentCleanup = null;

        window.addEventListener("popstate", () => this.handleRoute());
        
        document.addEventListener("spa-navigate", () => this.handleRoute());
        
        document.body.addEventListener("click", (event) => {

            const link = event.target.closest("a");

            //Si es un enlace de la aplicación
            if (link && link.href.startsWith(window.location.origin)) {
                
                //Si es un enlace no de la SPA sino de otras partes que son MPA
                if (link.dataset.external === "true" || link.target === "_blank") {
                    return;
                }
                
                event.preventDefault();
                const path = link.getAttribute("href");
                
                if (path === window.location.pathname) return;
                
                history.pushState(null, "", path);
                this.handleRoute();
            }
        });
    }

    handleRoute = async () => {

        //Obtener ruta actual
        let path = window.location.pathname;

        //Pasar a ruta por defecto (la del formulario de reporte) si estamos en "/"
        if (path === "/") {
            history.replaceState(null, "", this.defaultRoute);
            path = this.defaultRoute;
        }

        const route = this.routes[path];
        
        //Si no es ruta SPA, redirigimos a la ruta por defecto
        if (!route) {
            history.replaceState(null, "", this.defaultRoute);
            this.handleRoute();
            return;
        }

        const navbarCollapse = document.querySelector('#navbarNavAltMarkup');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }

        const appContainer = document.querySelector("#app-container");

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

        if (this.currentCleanup) {
            try {
                this.currentCleanup();
            } catch (error) {
                console.error("Error al borrar la vista:", e);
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
