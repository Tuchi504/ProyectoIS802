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
        this.buttons = null;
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
                            
                            <div class="col-md-12">
                                <h2>Datos anuales</h2>
                            </div>

                            <div class="col-md-6">
                                <div class="chart-item d-flex border justify-content-center">
                                    <div class="spinner-border text-primary" role="status">
                                        <span class="visually-hidden">Loading...</span>
                                    </div>
                                    <canvas id="line-chart-1"></canvas>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="chart-item d-flex border justify-content-center">
                                    <div class="spinner-border text-primary" role="status">
                                        <span class="visually-hidden">Loading...</span>
                                    </div>
                                    <canvas id="line-chart-2"></canvas>
                                </div>
                            </div>

                            <div class="col-md-8">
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

                            <div class="col-md-8">
                                <div class="chart-item border rounded bg-warning text-dark">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <div class="chart-item border rounded bg-info text-dark">
                                    <canvas id=""></canvas>
                                </div>
                            </div>

                            <div class="col-md-6">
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
            const canvasDiv = this.querySelectorAll(".chart-item"); 
            let [chart1Data, chart2Data] = response;

            canvasDiv[0].removeChild(canvasDiv[0].querySelector(".spinner-border"));
            canvasDiv[1].removeChild(canvasDiv[1].querySelector(".spinner-border"));
            this.lineChart1 = new Chart(lineChartElement1, chart1Data);
            this.lineChart2 = new Chart(lineChartElement2, chart2Data);

            // Otorgando funcionalidad a los botones del periodo
            this.buttons = this.querySelectorAll('input[name="period"]');
            this.buttons.forEach(input => {
                input.disabled = false;
                input.addEventListener('change', this.toggleButtonAction.bind(this, input));
            });

    }

    /**
     * Este método lee datos recibidos tanto para la petición por defecto como la petición filtrada
     * y les otorga la forma que espera el constructor de Chart.
     * @author ariel.teruel@unah.hn
     * @version 1.0
     * @date 2026/04/06
     * @since 2026/04/06
     * @param {JSON} data Los datos recibidos de la petición para los múltiples gráficos 
     * @param {boolean} isDefault Determina si se estructurarán los datos de los dos gráficos por defecto
     * @returns {Array} Un arreglo con los datos en la forma requerida para construir cada Chart
     */
    structureChartData (data, isDefault = true) {

        if (isDefault) {

            const lineChart1RawData = data.reports;
            const lineChart2RawData = data.cases;

            let monthParameterDataChart1 = [];  
            let dataParameterDataChart1 = [];
            let monthParameterDataChart2 = [];
            let dataParameterDataChart2 = [];

            for (let Elem of lineChart1RawData) {
                monthParameterDataChart1.push(Elem.mes);
                dataParameterDataChart1.push(parseInt(Elem.num_reportes));
            }

            for (let Elem of lineChart2RawData) {
                monthParameterDataChart2.push(Elem.mes);
                dataParameterDataChart2.push(parseInt(Elem.num_casos));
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
                }, options: {
                    animation: {
                        duration: 1600,
                        easing: 'easeInOutQuart',
                    },
                    animations: {
                        x: {
                            from: 0
                        },
                        y: {
                            from: 0
                        }
                    }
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
                }, options: {
                    animation: {
                        duration: 1600,
                        easing: 'easeInOutQuart',
                    },
                    animations: {
                        x: {
                            from: 0
                        },
                        y: {
                            from: 0
                        }
                    }
                }
            }

            return [lineChart1ProcessedData, lineChart2ProcessedData];
        
        } else {
            
            // Estructura los datos de los últimos seis gráficos
            return data;
        }
    }

    // Esta función permite que cada botón de filtrado realice su petición de datos
    async toggleButtonAction (toggleButton = new HTMLInputElement) {
        
        this.buttons.forEach((input) => {
            input.disabled = true;
        });

        const param = parseInt(toggleButton.id.split("-")[1]);
        const structuredData = await this.obtainProcessedChartData(PERIOD_FILTER_ENG[param]);
        console.log(structuredData);

        // response son los datos ya estructurados
        this.filteredChartDraw(structuredData);
        this.filterSetting = param;

        this.buttons.forEach((input) => {
            input.disabled = false;
        });
    }

    // Esta función dibuja seis gráficos con datos ya estructurados
    filteredChartDraw(structuredData) {
        
        if (this.filterSetting === null) {
            // Dibuja por primera vez los gráficos
        } else {
            // Actualiza los gráficos existentes
        }
    }
    

    /**
     * Este método no otorga funcionalidad nueva; encadena fetchChartData con structureChartData()
     * para que el "function caller" manipule datos y peticiones lo menos posible.
     * @param {string} filter Uno de tres filtros posibles (o el filtro vacío, que realiza la petición por defecto)
     * @returns {Array}  Un arreglo con los datos para cada gráfico
     */
    async obtainProcessedChartData (filter = '') {
        
        let rawData, processedData;
        let defaultSetting = filter === "" ? true : false;

        rawData = await this.fetchChartData(filter);
        processedData = this.structureChartData(rawData.data, defaultSetting);
        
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