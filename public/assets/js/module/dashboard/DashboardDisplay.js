import { MONTHS, PERIOD, PERIOD_FILTER } from "../utils/Constants.js"; 
import { ServerException } from "../utils/ServerException.js";

/**
 * Clase que abstrae información relevante para la obtención de datos
 * y métodos para obtenerla, estructurarla, y actualizarla.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @since 2026/04/05
 * @date 2026/04/05
 */
class DashboardDisplay extends HTMLElement {

    async connectedCallback() {

        this.filterSetting = null;
        this.apiURL = this.getAttribute("data-api-url");

        this.innerHTML = `<div class="container-fluid bg-white p-2 m-1 mt-5 d-flex flex-column flex-grow-1 h-100 w-100" id="stats-box">
                <h1 class="text-center my-3">Estadísticas del Sistema</h1>
                <div class="row rounded border border-black mx-2">

                    <div class="col-sm-2 d-flex flex-column border-end rounded p-3" id="configuration-column">
                            <p class="text-muted small text-uppercase fw-bold mb-3" id="period-label">Período</p>
                            <div class="btn-group-vertical w-100" role="group">
                                <input type="radio" class="btn-check" name="period" id="filter-1" autocomplete="off" disabled>
                                <label class="btn btn-dark" for="filter-1">Último ${PERIOD_FILTER[1].toLowerCase(PERIOD_FILTER[1])}</label>

                                <input type="radio" class="btn-check" name="period" id="filter-2" autocomplete="off" disabled>
                                <label class="btn btn-dark" for="filter-2">Último ${PERIOD_FILTER[2].toLowerCase(PERIOD_FILTER[2])}</label>

                                <input type="radio" class="btn-check" name="period" id="filter-3" autocomplete="off" disabled>
                                <label class="btn btn-dark" for="filter-3">Último ${PERIOD_FILTER[2].toLowerCase(PERIOD[3])}</label>
                            </div>
                    </div> 
                    
                    <div class="col-sm-10 rounded" id="stats-column">
                        <div class="row g-4 h-100">           

                            <div class="col-md-6">
                                <div class="bento-item">
                                    <canvas id="line-chart-1"></canvas>
                                </div>
                            </div>

                            <div class="col-md-6">
                                
                                <div class="bento-item">
                                    <canvas id="line-chart-2"></canvas>
                                </div>
                                    
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-warning text-dark">
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-info text-dark">
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-secondary">
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-warning text-dark">
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-info text-dark">
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="bento-item bg-secondary">
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="bento-item bg-warning text-dark">
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="bento-item bg-info text-dark">
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div> `;

            const lineChart1 = this.querySelector("canvas#line-chart-1");
            const lineChart2 = this.querySelector("canvas#line-chart-2");

            // Aquí irán los dos resultados de la primera petición asíncrona
            // const [lineChartData1, lineChartData2] =  await obtainProcessedChartData();
            
            let lineChart1Data = {type: 'line',
                                data: {
                                        labels: [MONTHS[0], MONTHS[1], MONTHS[2]],
                                        datasets: [{
                                            label: 'Número de reportes por mes',
                                            data: [210, 260, 250],
                                            fill: false,
                                            borderColor: 'rgb(190, 97, 149)',
                                            tension: 0.1
                                        }]
                                        },
                                options: {animation: {
                                            duration: 1000,           // milliseconds
                                            easing: 'easeInOutQuart' // animation curve}
                                        }
                                    }
                                };

            
            let lineChart2Data = {type: 'line',
                                    data: {
                                        labels: [MONTHS[0], MONTHS[1], MONTHS[2]],
                                        datasets: [{
                                            label: 'Número de casos por mes',
                                            data: [45, 70, 78],
                                            fill: false,
                                            borderColor: 'rgba(103, 224, 76, 0.81)',
                                            tension: 0.1
                                        }]
                                    },
                                    options: {animation: {
                                            duration: 1000,           // milliseconds
                                            easing: 'easeInOutQuart' // animation curve}
                                        }
                                    }
                                };

            
            // Otorgando funcionalidad a los botones del periodo
            let buttons = this.querySelectorAll('input[name="period"]');
            buttons.forEach(input => {
                input.disabled = false;
                input.addEventListener('change', this.toggleButtonAction.bind(this, input));
            });

    }

    // Este método dará la forma que espera el constructor de Chart para los datos
    structureChartData (data, isDefault = true) {

        // si isDefault es verdadero, da estructura a los datos por defecto (los dos gráficos de línea])
        // si no lo es, da estructura a los demás gráficos
        let newData = data;
        return newData;
    }

    // Este  método dibuja a los elementos Chart en el DOM.
    // Si alreadyFiltered === true, actualiza los gráficos. Si no, los dibuja por primera vez.
    filteredChartDraw (structuredData, alreadyFiltered = true) {

    }

    // Esta función permite que cada botón de filtrado realice su petición de datos
    async toggleButtonAction (toggleButton = new HTMLInputElement) {
        
        const param = toggleButton.id.split("-")[1];
        //const response = await fetchData(PERIOD_FILTER[param]);
        //return response.json();
        console.log(`SOY EL NÚMERO ${param}`);
        
        //this.filteredChartDraw(structuredData, alreadyFiltered);
        this.filterSetting = param;
    }
    

    // Este método encadena fetchData con structureData para tener una sola función que devuelve los datos de los Chart
    async obtainProcessedChartData (filter = '', isDefault = true) {
        
        return "";
    }

    // Este método ralizará la petición de datos para todos los gráficos filtrados
    async fetchChartData (filter = '') {
        
        let urlParams;
        if (filter === '') {
            urlParams = filter;
        } else {
            urlParams = `?period=${filter}`;
        };

        try {
            const response = await fetch(`${this.apiURL}${urlParams}`);
            if (!response.ok || response.json.status) {
                throw new ServerException(`Ocurrió un error de servidor`);
            }
            let result = await response.json();
            return result;
        } catch (error) {
            console.error(error.message);
        }
    }
}

/**
 * Registra el elemento dashboard-display como la clase DashboardDisplay
 */
const registerDashboard = () => {
    customElements.define("dashboard-display", DashboardDisplay);
};

export {registerDashboard};