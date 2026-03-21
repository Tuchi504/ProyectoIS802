class LandingPage extends HTMLElement{

    async connectedCallback(){

        const imgPREV = this.getAttribute('data-image-previous-id');
        const imgNEXT = this.getAttribute('data-image-next-id');
        const imgRisk = this.getAttribute('data-image-central-id');
        const buttonPrev = this.getAttribute('data-button-prev-id');
        const buttonNext = this.getAttribute('data-button-next-id');
        const titleRisk = this.getAttribute('data-text-title-risk-id');
        const descriptionRisk = this.getAttribute('data-text-description-risk-id');
        const buttonMedical = this.getAttribute('data-button-medical-id');
        const buttonPsych = this.getAttribute('data-button-psych-id')
        const buttonTecn = this.getAttribute('data-button-tecn-id');
        const imgTech = this.getAttribute('data-image-tech-id');
        const titleTech = this.getAttribute('data-text-tech-id');
        const descriptionTech = this.getAttribute('data-description-tech-id');


        this.innerHTML =`
<header class="position-relative overflow-hidden w-100 py-3 py-md-5" style="min-height: 80vh;">
    
    <img src="assets/img/landing-page/industry2.webp" 
         class="position-absolute w-100 h-100 object-fit-cover" 
         style="top: 0; left: 0; z-index: 0;" 
         alt="stock-industry-image">

    <div class="container position-relative py-3" style="z-index: 2;">
        
        <div class="row align-items-center gy-4">
            
            <div class="col-12 col-lg-6 text-start">
                <h1 class="display-3 fw-bold text-white mb-2">Reporte de<br>riesgos<br>ocupacionales</h1>
                <p class="lead text-white mb-4">Promoviendo espacios de trabajo más seguros</p>
                <a class="btn btn-secondary btn-lg text-white w-75" href="/report-form">!A reportar¡</a>
            </div>

            <div class="col-12 col-lg-5 offset-lg-1 mt-5 mt-lg-0">
                <div class="bg-dark p-3 p-md-4 rounded-4 shadow-lg text-center">
                    <h2 class="text-white h5 mb-2">¿Tienes dudas en cómo llenar nuestro formulario?</h2>
                    <p class="text-white-50 mb-3 small">Mira este video:</p>
                    
                    <div class="ratio ratio-16x9 rounded-3 overflow-hidden border border-secondary">
                        <iframe src="https://youtube.com/embed/QnaWrvz0rb0?si=Hm4luqZzTSX6qW3h&rel=0" 
                                title="YouTube video" 
                                allowfullscreen></iframe>
                    </div>
                </div>
            </div>
            
        </div>
    </div>

</header>

<div class="container-fluid position-relative bg-dark rounded-5 w-100 p-2">
    <div class="row align-items-center">
        <div class="col-12 col-md-6 px-3 px-md-5 mb-5 mb-md-0 text-center text-md-start">
            <h1 class="display-3 text-white mb-3">Tipos de riesgos ocupacionales</h1>
        
            <div class="mb-2" style="min-height: 50px">
                <h1 id="${titleRisk}" class="text-black text m-0">Riesgo Locativo</h1>
            </div>
            <div class="pb-2 w-100 w-md-75 mx-auto mx-md-0" style="min-height: 150px">
                <p id="${descriptionRisk}" class="lead text-white m-0">Riesgos inherentes a las instalaciones físicas del sitio de trabajo, pudiendo ser pisos,techos,ventanas,puertas, ventilacion,etc.</p>
            </div>
        </div>

        <div class="col-12 col-md-6 d-flex flex-column align-items-center justify-content-center pt-3 pt-md-5" style="overflow:visible !important;">
            
            <div class="position-relative container-carrousel">
                
                    <img id="${imgPREV}" src="assets/img/landing-page/risk_ergonomic.webp"
                        class="img-carrousel img-left border border-black">
                    
                    <img id="${imgNEXT}" src="assets/img/landing-page/risk_mecanical.webp" 
                        class="img-carrousel img-right border border-black">
                    
                    <img id="${imgRisk}" src="assets/img/landing-page/risk_local.webp" 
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

<div id="hygieneAndSecurity" class="container-fluid position-relative bg-dark w-100 p-2">
    <h1 class="text-white text-center display-3"> <u>Higiene</u> y <u>Seguridad</u> en<br>nuestro lugar de trabajo</h1>
    <div class="row pt-4 gap-4 justify-content-center">

        <div class="card col-md-3 p-0 bg-dark border-0" style="width: 350px;">

            <div class="position-relative w-100" style="height: 250px;"> 
                <img id="imgHig1" src="assets/img/landing-page/higiene.webp" class="position-absolute card-img-top rounded-3 w-100 h-100 object-fit-cover" alt="Higiene Base">
                <img id="imgHig2" src="assets/img/landing-page/hygiene-industrial.webp" class="position-absolute w-100 h-100 rounded-3 object-fit-cover" alt="Higiene Industrial">
            </div>

            <div class="card-body p-0">
                <h4 class="card-title text-white pt-1 pb-1">Higiene</h4>
                <p class="card-text text-start pt-1 text-white-50">Representada por todas aquellas técnicas que previenen la aparición de <strong>enfermedades profesionales</strong> modificando para ello el <strong>medio ambiente físico, químico o biológico</strong>.</p>
            </div>
        </div>

        <div class="card col-md-3 p-0 bg-dark border-0" style="width: 350px;">
            
            <div class="position-relative w-100" style="height: 250px;">
                <img id="imgSec1" src="assets/img/landing-page/seguridad.webp" class="position-absolute card-img-top rounded-3 w-100 h-100 object-fit-cover" alt="Security-stock">

                <img id="imgSec2" src="assets/img/landing-page/security-industry.webp" class="position-absolute w-100 h-100 rounded-3 object-fit-cover" alt="security2-stock">
            </div>

            <div class="card-body p-0">
                <h4 class="card-title text-white pt-1 pb-1">Seguridad</h4>
                <p class="card-text text-start pt-1 text-white-50">Es la prevención de riesgos laborales cuyo objetivo es la aplicación de medidas y el desarrollo de las actividades necesarias para la prevención de riesgos derivados del trabajo.</p>
            </div>
        </div>
        <div class="card col-md-3 p-0 bg-dark border-0" style="width: 350px;">
            <div class="position-relative w-100" style="height: 250px;">
                <img id="imgImp1" src="assets/img/landing-page/importancy.webp" class="position-absolute card-img-top rounded-3 w-100 h-100 object-fit-cover" alt="Importancy-stock">
                <img id="imgImp2" src="assets/img/landing-page/importancy2.webp" class="position-absolute w-100 h-100 rounded-3 object-fit-cover" alt="Importancy2-stock">>
            </div>

            <div class="card-body p-0">
                <h4 class="card-title text-white pt-1 pb-1">¿Por qué son importantes?</h4>
                <p class="card-text text-start pt-1 text-white-50">Son pilares fundamentales para proteger la vida, salud y bienestar de compañeros, preveniendo así accidentes o enfermedades profesionales.</p>
            </div>
        </div>
    </div>
</div>
<div class="container-fluid position-relative bg-dark w-100" style="height: 25vh"></div>

<div id="preventiveManners" class="container-fluid position-relative rounded-5 bg-black w-100 p-2">
     <h1 class="text-white text-center display-3">Medidas preventivas <br>de accidentes</h1>
     <div class="row pt-4 gap-4 justify-content-center">
            <div class="col-md-5 d-flex justify-content-center align-items-start">
                <div class="btn-group-vertical" role="group" aria-label="Vertical button group">
                    <button type="button" id="${buttonMedical}" class="btn btn-danger w-100 py-3 mb-1">Medidas médicas</button>
                    <button type="button" id="${buttonPsych}" class="btn btn-secondary w-100 py-3 mb-1">Medidas psicológicas</button>
                    <button type="button" id="${buttonTecn}" class="btn btn-secondary w-100 py-3">Medidas técnicas</button>
                </div>
            </div>

            <div class="col-md-5 d-flex justify-content-center">
                <div class="card p-0 bg-dark border-0" style="width: 350px; min-height: 450px;">
                    <img id="${imgTech}" src="assets/img/landing-page/medida-medica.webp" 
                        class="card-img-top rounded-3">
                    <div class="card-body p-4">
                        <h4 id="${titleTech}" class="card-title text-white pt-1 pb-2">Medidas preventivas médicas</h4>
                        <p id="${descriptionTech}" class="card-text text-start text-white-50">Uso de equipo de protección personal(EPP), la capacitación continua, el orden o limpieza de las areas y los protocolos de bioseguridad como el lavado de manos y manejo de residuos.</p>
                    </div>
                </div>
            </div>
     </div>
</div>


<div class="container-fluid bg-dark"> 
    <footer class="container d-flex flex-wrap justify-content-between align-items-center py-4"> 
        <div class="col-md-4 d-flex align-items-center"> 
            <a href="/" class="mb-3 me-2 mb-md-0 text-white text-decoration-none lh-1"> 
                <i class="bi bi-bootstrap-fill fs-4"></i>
            </a> 
            <span class="mb-3 mb-md-0 text-white-50">© 2026 Reporte de Riesgos Ocupacionales</span> 
        </div> 

        <ul class="nav col-md-4 justify-content-end list-unstyled d-flex"> 
            <li class="ms-3">
                <a class="text-white-50 fs-4" href="#"><i class="bi bi-instagram"></i></a>
            </li> 
            <li class="ms-3">
                <a class="text-white-50 fs-4" href="#"><i class="bi bi-facebook"></i></a>
            </li> 
        </ul> 
    </footer> 
</div>
        `;
    }

}

const registerLandingPage = () => {

    customElements.define('landing-page',LandingPage);
}

export { registerLandingPage };