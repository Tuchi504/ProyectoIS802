class LandingPage extends HTMLElement{

    async connectedCallback(){

        const imgPREV = this.getAttribute('data-image-previous-id');
        const imgNEXT = this.getAttribute('data-image-next-id');
        const imgRisk = this.getAttribute('data-image-central-id');
        const buttonPrev = this.getAttribute('data-button-prev-id');
        const buttonNext = this.getAttribute('data-button-next-id');
        const titleRisk = this.getAttribute('data-text-title-risk-id');
        const descriptionRisk = this.getAttribute('data-text-description-risk-id');

        this.outerHTML =`
        <header class="position-relative overflow-hidden">
        <img src="assets/img/landing-page/industry2.png" class="position-absolute w-100 h-100 object-fit-cover img-fluid" alt="stock-industry-image">

        <nav class="navbar navbar-expand-lg bg-black fixed-top">
            <div class="container-fluid">
                <a class="navbar-brand text-white" href="#">Home</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div class="navbar-nav">
                    <a class="nav-link text-white" href="#/help-page"><u>¿Cómo lleno mi formulario?</u></a>
                    </div>
                </div>
            </div>
        </nav>

        <div class="container text-start text-md-start pt-3 pb-2" style="z-index: 1;">
            <h1 class="display-3 fw-bold text-white">Reporte de<br>riesgos<br>ocupacionales</h1>
            <p class="lead text-white">Promoviendo espacios de trabajo más seguros</p>
            <a class="btn btn-secondary btn-lg text-white w-100" href="#/report-form">!A reportar!</a>
        </div>

    </header>

    <div class="container-fluid position-relative bg-dark rounded-5 w-100 p-2">
        <div class="row align-items-center">
            <div class="col-12 col-md-6 px-3 px-md-5 mb-5 mb-md-0 text-center text-md-start">
                <h1 class="display-3 text-white mb-3">Tipos de riesgos ocupacionales</h1>
            
                <div class="mb-2">
                    <h1 id="${titleRisk}" class="text-black text m-0">Riesgo Locativo</h1>
                </div>
                <div class="pb-2 w-100 w-md-75 mx-auto mx-md-0">
                    <p id="${descriptionRisk}" class="lead text-white m-0">Riesgos inherentes a las instalaciones físicas del sitio de trabajo, pudiendo ser pisos,techos,ventanas,puertas, ventilacion,etc.</p>
                </div>
            </div>

            <div class="col-12 col-md-6 d-flex flex-column align-items-center justify-content-center pt-3 pt-md-5" style="overflow:visible !important;">
                
                <div class="position-relative container-carrousel">
                    
                        <img id="${imgPREV}" src="assets/img/landing-page/risk_ergonomic.png"
                            class="img-carrousel img-left border border-black">
                     
                        <img id="${imgNEXT}" src="assets/img/landing-page/risk_mecanical.png" 
                            class="img-carrousel img-right border border-black">
                     
                        <img id="${imgRisk}" src="assets/img/landing-page/risk_local.png" 
                            class="img-carrousel img-central border border-white">
                </div>
            
                <div class="position-relative d-flex gap-3 mt-3" style="left:0px">
                 <button type="button" id="${buttonPrev}" class="btn btn-outline-light">
                        <span class="bi bi-arrow-left"></span>
                    </button>
                    <button type="button" id="${buttonNext}" class="btn btn-outline-light">
                        <span class="bi bi-arrow-right"></span>
                    </button>
                </div>
            </div>    
        </div>
    </div>      
        `;
    }

}

const renderLandingPage = () => {
    customElements.define('landing-page',LandingPage);

    const imgRisk = document.getElementById("imgRisk");
    const imgPrev = document.getElementById("imgPREV");
    const imgNXT = document.getElementById("imgNEXT");
    const titleRisk = document.getElementById("titleRisk");
    const descriptionRisk = document.getElementById("descriptionRisk")
    const buttonNxt = document.getElementById("buttonNext");
    const buttonPrev = document.getElementById("buttonPrev");

    return [imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,buttonNxt,buttonPrev]
}

export {renderLandingPage};