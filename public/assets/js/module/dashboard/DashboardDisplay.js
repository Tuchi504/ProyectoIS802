import { MONTHS, PERIOD_FILTER, PERIOD_FILTER_ENG } from "../utils/Constants.js"; 
import { ServerException } from "../utils/ServerException.js";
import { renderErrorToast } from "../utils/ErrorToast.js";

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
        this.lineChart1 = null;
        this.lineChart2 = null;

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
                                <label class="btn btn-dark" for="filter-3">Último ${PERIOD_FILTER[3].toLowerCase(PERIOD_FILTER[3])}</label>
                            </div>
                    </div> 
                    
                    <div class="col-sm-10 rounded" id="stats-column">
                        <div class="row g-4 h-100">           

                            <div class="col-md-6">
                                <div class="chart-item">
                                    <canvas id="line-chart-1"></canvas>
                                </div>
                            </div>

                            <div class="col-md-6">
                                
                                <div class="chart-item">
                                    <canvas id="line-chart-2"></canvas>
                                </div>
                                    
                            </div>

                            <div class="col-md-4">
                                <div class="chart-item border rounded bg-warning text-dark">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="chart-item border rounded bg-info text-dark">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="chart-item border rounded bg-secondary">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="chart-item border rounded bg-warning text-dark">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="chart-item border rounded bg-info text-dark">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-4">
                                <div class="chart-item border rounded bg-secondary">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div> `;

            let response = await this.obtainProcessedChartData();
            
            const lineChartElement1 = this.querySelector("canvas#line-chart-1");
            const lineChartElement2 = this.querySelector("canvas#line-chart-2");
            let [chart1Data, chart2Data] = response;
            this.lineChart1 = new Chart(lineChartElement1, chart1Data);
            this.lineChart2 = new Chart(lineChartElement2, chart2Data);

            // Otorgando funcionalidad a los botones del periodo
            let buttons = this.querySelectorAll('input[name="period"]');
            buttons.forEach(input => {
                input.disabled = false;
                input.addEventListener('change', this.toggleButtonAction.bind(this, input));
            });

    }

    // Este método dará la forma que espera el constructor de Chart para los datos
    structureChartData (data, isDefault = true) {

        if (isDefault) {

            const lineChart1RawData = data.reports;
            const lineChart2RawData = data.cases;

            let monthParameterDataChart1 = [];  
            let dataParameterDataChart1 = [];
            let monthParameterDataChart2 = [];
            let dataParameterDataChart2 = [];

            for (let Elem of lineChart1RawData) {
                monthParameterDataChart1.push(Elem.mes)
                dataParameterDataChart1.push(Elem.num_reportes)
            }

            for (let Elem of lineChart2RawData) {
                monthParameterDataChart2.push(Elem.mes);
                dataParameterDataChart2.push(Elem.num_casos);
            }

            const lineChart1ProcessedData = {
                type: 'line',
                data: {
                    labels: monthParameterDataChart1,
                    datasets: [{
                        label: "Número de reportes por mes",
                        data: dataParameterDataChart1,
                        fill: false,
                        borderColor: 'rgb(190, 97, 149)',
                        tension: 0.1
                    }]
                }
            }

            const lineChart2ProcessedData = {
                type: 'line',
                data: {
                    labels: monthParameterDataChart2,
                    datasets: [{
                        label: "Número de casos por mes",
                        data: dataParameterDataChart2,
                        fill: false,
                        borderColor: 'rgb(190, 97, 149)',
                        tension: 0.1
                    }]
                }
            }

            return [lineChart1ProcessedData, lineChart2ProcessedData];
        
        } else {

            return "";
        }
    }

    // Este  método dibuja a los elementos Chart en el DOM.
    // La variable de estado filterSetting, en caso de ser null, hace que se dibujen por primera vez. De otra forma, se actualizan.
    filteredChartDraw (structuredData) {
        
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
    

    // Este método encadena fetchChartData con structureChartData para tener una sola función que devuelve los datos de los Chart
    async obtainProcessedChartData (filter = '') {
        
        let rawData, processedData;
        
        if (filter === "") {
            rawData = await this.fetchChartData();
            processedData = this.structureChartData(rawData.data);
        } else {
            rawData = await this.fetchChartData(filter);
        }
        
        return processedData;
    }

    /**
     * Este método recibe datos con los tres filtros posibles y el retorno por defecto.
     * También maneja las excepciones relacionadas a este proceso.
     * @author ariel.teruel@unah.hn
     * @version 1.0
     * @date 2026/04/06
     * @sice 2026/04/06
     * @param {String} filter Uno de los filtros pre-definidos como constantes en el sistema. El flujo de datos no puede permitir un filtro inesperado. 
     * @returns {Promise} La respuesta procesada del servidor. Si no se puede obtener, ocurre un error.
     */
    async fetchChartData (filter = '') {
        
        let urlParams;
        if (filter === '') {
            urlParams = filter;
        } else {
            urlParams = `?period=${filter}`;
        };

        try {

            const response = await fetch(`${this.apiURL}${urlParams}`);
            const processedResponse = await response.json();
            if (!response.ok) {
                console.error(response);
                throw new ServerException(`Ocurrió un error crítico intentando acceder a los datos\n<b>(${response.statusText})</b>`);
            } else if (processedResponse.status === false) {
                throw new ServerException(`Ocurrió un error en el acceso a los datos:\n${response.json.message}`);
            }
            return processedResponse;
        } catch (error) {

            renderErrorToast(error.message);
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