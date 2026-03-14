let controller = null;

const mountView = async (container) => {
    controller = new AbortController();
    
    container.innerHTML = `
<div class="container mt-5 pt-4 text-center">
    <h1 class="display-4 mb-4">Ayuda / ¿Cómo lleno mi formulario?</h1>
    <div class="row justify-content-center">
        <div class="col-md-8 text-start">
            <div class="card shadow-sm mb-4">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-1-circle-fill text-primary"></i> Selecciona un riesgo</h5>
                    <p class="card-text">Haz clic en una de las categorías de riesgo (locativo, mecánico, incendios, etc.) que mejor represente la situación que estás reportando.</p>
                </div>
            </div>
            <div class="card shadow-sm mb-4">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-2-circle-fill text-primary"></i> Agrega evidencias</h5>
                    <p class="card-text">Puedes subir archivos, fotos, videos o notas de voz para apoyar tu reporte. Haz clic en los iconos correspondientes de la parte inferior del formulario.</p>
                </div>
            </div>
            <div class="card shadow-sm mb-4">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-3-circle-fill text-primary"></i> Envía de forma anónima</h5>
                    <p class="card-text">Una vez seleccionados el riesgo y las evidencias, haz clic en "Enviar reporte". El envío es <strong>100% anónimo</strong>.</p>
                </div>
            </div>
        </div>
    </div>
    <a href="/report-form" class="btn btn-primary btn-lg mt-3">Ir a reportar</a>
</div>
    `;
}

const cleanView = () => {
    if (controller) {
        //Elimina los event listeners agregados para evitar duplicidad al volver a cargar la vista.
        controller.abort();
        controller = null;
    }
}

export { mountView, cleanView }