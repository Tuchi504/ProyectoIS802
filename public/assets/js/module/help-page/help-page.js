class HelpPage extends HTMLElement {

    async connectedCallback() {

        const modalVideo = this.getAttribute('data-modal-video');
        const inputSearch = this.getAttribute('data-search-word');
        const buttonModal = this.getAttribute('data-button-modal');
        const accordionOne = this.getAttribute('data-accordion-one');
        const accordionTwo = this.getAttribute('data-accordion-two');
        const accordionThree = this.getAttribute('data-accordion-three');
        const accordionFour = this.getAttribute('data-accordion-four');

        this.innerHTML =`
    <div class="modal fade" id="${modalVideo}" tabindex="-1">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5" id="exampleModalLabel">Guia audiovisual de formulario</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
                <div class="modal-body p-0">
                    <div class="ratio ratio-16x9">
                        <iframe src="https://youtube.com/embed/QnaWrvz0rb0?si=Hm4luqZzTSX6qW3h&rel=0" title="YouTube video" allowfullscreen></iframe>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="d-flex align-items-center flex-column w-100 h-100">
        <h1 class="pt-4" style="color: #0b3948;">Preguntas Recurrentes</h1>
        <h3 class="pb-4" style="color: #416165;">Clarifica tus dudas sobre los reportes</h3>
       
        <div class="w-75 d-flex pb-4">
            <input id="${inputSearch}" class="form-control me-2 w-75 flex-fill" type="search" placeholder="Palabra a buscar" aria-label="Search"/>
        </div>

        <div class="accordion w-75" id="accordionExample">

            <div class="accordion-item" id="${accordionOne}">
                <h2 class="accordion-header">
                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style="background-color:#acb0bdff;">
                   ¿Mis reportes se hacen de forma totalmente anónima?
                </button>
                </h2>
                <div id="collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body" style="background-color: #d0cdd7ff;">
                    <strong>Sí.</strong> No recopilamos ningún dato personal del empleado, ya que nuestro único interés reside en la información reportada y no en la identidad de quien la proporciona. Por favor, complete el formulario con total tranquilidad, sin temor a consecuencias futuras.
                </div>
                </div>
            </div>

            <div class="accordion-item" id="${accordionTwo}">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style="background-color:#acb0bdff;">
                    ¿Qué sucede con la evidencia que subo?
                </button>
                </h2>
                <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body" style="background-color: #d0cdd7ff;">
                    Todos los archivos adjuntos (imágenes, videos, audios y documentos) al reporte, <strong>se almacenan de forma segura en nuestra base de datos</strong>.
                </div>
                </div>
            </div>

            <div class="accordion-item" id="${accordionThree}">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style="background-color:#acb0bdff;">
                    ¿Por qué se pide mi localización para reportar un riesgo ocupacional?
                </button>
                </h2>
                <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body" style="background-color: #d0cdd7ff;">
                    Esta información es relevante para mitigar mejor los riesgos ocupacionales. Las coordenadas solicitadas nos permiten:<br><strong>Prevenir accidentes:</strong> Detectar tendencias en áreas específicas antes de que ocurran incidentes graves.<br> <strong>Actuar de inmediato:</strong> Identificar la localización exacta del riesgo para aplicar medidas correctivas rápidas.<br> <strong>Mejorar la seguridad:</strong> Trazar rutas de evacuación más eficientes y señalizar zonas críticas.
                </div>
                </div>
            </div>

            <div class="accordion-item" id="${accordionFour}">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour" style="background-color:#acb0bdff;">
                    ¿Quienes verán los reportes que yo suba?
                </button>
                </h2>
                <div id="collapseFour" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                    <div class="accordion-body" style="background-color: #d0cdd7ff;">
                    Los miembros de la Comisión Mixta(<strong>ejecutivos y empleados de la empresa</strong>) los cuales se encargan de <strong>analizar, gestionar y evaluar</strong> las evidencias junto a la demás información pertinente para tomar las decisiones pertinentes.
                    </div>
                </div>
            </div>

        </div>
        <button id="${buttonModal}" type="button" class="btn w-50 d-flex mt-4 justify-content-center align-items-center text-white" style="background-color: darkslateblue;">
            ¿Cómo llenar mi formulario?
        </button>
    </div>
        `;
    }
}

const registerHelpPage = () => {

    customElements.define('help-page',HelpPage);
}

export {registerHelpPage}