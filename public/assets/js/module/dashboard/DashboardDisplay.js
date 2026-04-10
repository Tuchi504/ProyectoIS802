import { PERIOD_FILTER, PERIOD_FILTER_ENG, PIE_CHART_OPTIONS, 
    RISK_TYPE_COLOR, LINE_CHART_OPTIONS, BAR_CHART_OPTIONS, 
    CHART_NAMES, DATA_TYPE_PALETTE, CHART_LABEL_NAMES,
    EVENT_COLOR, DISCARD_COLOR
 } from "../utils/Constants.js"; 
import { ServerException } from "../utils/ServerException.js";
import { renderErrorToast } from "../utils/ErrorToast.js";

let reportData = {};
/**
 * Clase que abstrae información relevante para la obtención de datos de estadísticas
 * y métodos para obtenerlos, estructurarlos, y actualizarlos.
 * @author ariel.teruel@unah.hn
 * @version 4.0
 * @since 2026/04/05
 * @date 2026/04/08
 */
class DashboardDisplay extends HTMLElement {

    /**
     * Define atributos y despliega al elemento HTML.
     * También contiene la petición de estadísticas por defecto.
     * @author ariel.teruel@unah.hn
     * @version 2.0
     * @since 2026/04/05
     * @date 2026/04/07
     */
    async connectedCallback() {

        this.filterSetting = 0;
        this.apiURL = this.getAttribute("data-api-url");
        this.buttons = null;

        this.innerHTML = `<div class="container-fluid bg-white p-2 m-1 mt-5 d-flex flex-column flex-grow-1 h-100 w-100" id="stats-box">
                <h1 class="text-center my-3">Estadísticas del Sistema</h1>
                <div class="row rounded border border-black mx-2">

                    <div class="col-sm-2 d-flex flex-column border-end rounded p-3" id="configuration-column">
                            <p class="text-muted small text-uppercase fw-bold mb-3" id="period-label">Periodo</p>
                            <div class="btn-group-vertical w-100" role="group">
                            
                                <input type="radio" class="btn-check" name="period" id="filter-1" autocomplete="on" disabled>
                                <label class="btn btn-dark" for="filter-1">Último ${PERIOD_FILTER[1].toLowerCase(PERIOD_FILTER[1])}</label>

                                <input type="radio" class="btn-check" name="period" id="filter-2" autocomplete="off" disabled>
                                <label class="btn btn-dark" for="filter-2">Último ${PERIOD_FILTER[2].toLowerCase(PERIOD_FILTER[2])}</label>

                                <input type="radio" class="btn-check" name="period" id="filter-3" autocomplete="off" disabled>
                                <label class="btn btn-dark" for="filter-3">Último ${PERIOD_FILTER[3].toLowerCase(PERIOD_FILTER[3])}</label>
                                
                                <div class="input-group input-group-m mt-3">
                                    <label class="input-group-text" for="start-filter">INICIO</label>
                                    <input type="date" class="form-control" name="custom-period" id="start-filter"></input>
                                    <label class="input-group-text" for="end-filter">FIN</label>
                                    <input type="date" class="form-control" name="custom-period" id="end-filter"></input>
                                </div>
                                <button class="btn btn-dark" name="period" id="custom-period-button" disabled>Enviar</button>

                            </div>
                            <div class="mt-auto pt-4">
                                <p class="text-muted small text-uppercase fw-bold mb-3">Exportar</p>
                                <button type="button" class="btn btn-outline-info w-100 mb-2 btn-sm" id="buttonExportEjec">Reporte Ejecutivo</button>
                                <button type="button" class="btn btn-outline-warning w-100 btn-sm" id="buttonExportClient">Reporte Cliente</button>
                            </div>
                    </div> 
                    
                    <div class="col-sm-10 rounded" id="stats-column">
                        <div class="row g-4 h-100">           
                            
                            <div class="col-md-12">
                                <h2 id="annual-header">Datos anuales</h2>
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

                                <div class="col-md-12">
                                    <h2 id="period-header"></h2>
                                </div>

                                <div class="col-md-6 period-chart">
                                <label for="pie-chart-1" class="visually-hidden"><i>${CHART_NAMES.riskTypeChart}</i></label>
                                    <div class="chart-item rounded">
                                        <canvas id="pie-chart-1"></canvas>
                                    </div>
                                </div>

                                <div class="col-md-6 period-chart">
                                <label for="bar-chart-1" class="visually-hidden"><i>${CHART_NAMES.simpleChart}</i></label>
                                    <div class="chart-item rounded">
                                        <canvas id="bar-chart-1"></canvas>
                                    </div>
                                </div>
                                
                                <div class="col-md-2 period-chart">
                                <label for="bar-chart-2" class="visually-hidden"><i>${CHART_NAMES.discardedChart}</i></label>
                                    <div class="chart-item rounded">
                                        <canvas id="bar-chart-2"></canvas>
                                    </div>
                                </div>

                                <div class="col-md-4 period-chart">
                                <label for="pie-chart-2" class="visually-hidden"><i>${CHART_NAMES.dataTypeChart}</i></label>
                                    <div class="chart-item rounded">
                                        <canvas id="pie-chart-2"></canvas>
                                    </div>
                                </div>

                                <div class="col-md-3 period-chart">
                                <label for="pie-chart-3" class="visually-hidden"><i>${CHART_NAMES.caseStateChart}</i></label>
                                    <div class="chart-item rounded">
                                        <canvas id="pie-chart-3"></canvas>
                                    </div>
                                </div>

                                <div class="col-md-3 period-chart">
                                <label for="pie-chart-4" class="visually-hidden"><i>${CHART_NAMES.reportStateChart}</i></label>
                                    <div class="chart-item rounded">
                                        <canvas id="pie-chart-4"></canvas>
                                    </div>
                                </div>

                        </div>
                    </div>
                </div>
            </div> `;

            const response = await this.obtainProcessedChartData();
            const lineChartElement1 = this.querySelector("canvas#line-chart-1");
            const lineChartElement2 = this.querySelector("canvas#line-chart-2");
            const canvasDiv = this.querySelectorAll(".chart-item"); 
            this.canvasDiv = canvasDiv;

            if (response !== null) {
                let [chart1Data, chart2Data] = response;
    
                canvasDiv[0].removeChild(canvasDiv[0].querySelector(".spinner-border"));
                canvasDiv[1].removeChild(canvasDiv[1].querySelector(".spinner-border"));
                this.lineChart1 = new Chart(lineChartElement1, chart1Data);
                this.lineChart2 = new Chart(lineChartElement2, chart2Data);
            }

            this.dateFilter = this.querySelectorAll(`input[name="custom-period"]`);
            this.customFilterButton = this.querySelector("button#custom-period-button");
            this.buttons = this.querySelectorAll('input[name="period"]');
            this.buttons.forEach(input => {
                input.disabled = false;
                input.addEventListener('change', this.toggleButtonAction.bind(this, input));
            });
            this.customFilterButton.disabled = false;
            this.customFilterButton.addEventListener('click', this.toggleButtonAction.bind(this, this.customFilterButton));

            this.labels = this.querySelectorAll('label');
    }

    /**
     * Este método lee datos recibidos tanto para la petición por defecto como la petición filtrada
     * y les otorga la forma que espera el constructor de Chart.
     * @author ariel.teruel@unah.hn, @Chart.js 
     * @version 3.0
     * @date 2026/04/09
     * @since 2026/04/06
     * @param {JSON} data Los datos recibidos de la petición para los múltiples gráficos 
     * @param {boolean} defaultInstruction En caso de ser verdadero, se construyen los Chart por defecto. 
     * @returns {Array} Un arreglo con los datos en la forma requerida para construir cada Chart
    */
   structureChartData (data, defaultInstruction = true) {
       
       if (data !== null) {
           if (defaultInstruction) {
               
               const lineChart1RawData = data.reports;
               const lineChart2RawData = data.cases;

               // Estas banderas funcionarían para que la construcción de reporte para cliente
               // no incluya los valores artificiales nulos cuando solo hay un dato en el gráfico de linea,
               // pero no se llegó a corregir este problema.
                let [dataChart1ChangeFlag, dataChart2ChangeFlag] = [false, false];

                let monthParameterDataChart1 = [];
                let dataParameterDataChart1 = [];
                let monthParameterDataChart2 = [];
                let dataParameterDataChart2 = [];

                for (let Elem of lineChart1RawData) {
                    monthParameterDataChart1.push(Elem.mes);
                    dataParameterDataChart1.push(parseInt(Elem.num_reportes));
                }
                
                if (monthParameterDataChart1.length === 1) {
                    monthParameterDataChart1.push('');
                    monthParameterDataChart1.unshift('');
                    dataParameterDataChart1.push(null);
                    dataParameterDataChart1.unshift(null);
                    dataChart1ChangeFlag = true;
                }

                for (let Elem of lineChart2RawData) {
                    monthParameterDataChart2.push(Elem.mes);
                    dataParameterDataChart2.push(parseInt(Elem.num_casos));
                }

                if (monthParameterDataChart2.length === 1) {
                    monthParameterDataChart2.push('');
                    monthParameterDataChart2.unshift('');
                    dataParameterDataChart2.push(null);
                    dataParameterDataChart2.unshift(null);
                    dataChart2ChangeFlag = true;
                }


                let reportDataMonths1 = [];
                let reportDataValues1 = [];
                let reportDataMonths2 = [];
                let reportDataValues2 = [];
                
                if (dataChart1ChangeFlag) {
                    reportDataMonths1[0] = monthParameterDataChart1[1];
                    reportDataValues1[0] = dataParameterDataChart1[1];                    
                } else {
                    reportDataMonths1 = monthParameterDataChart1;
                    reportDataValues1 = dataParameterDataChart1;
                }

                if (dataChart2ChangeFlag) {
                    reportDataMonths2[0] = monthParameterDataChart2[1];
                    reportDataValues2[0] = dataParameterDataChart2[1];                    
                } else {
                    reportDataMonths2 = monthParameterDataChart2;
                    reportDataValues2 = dataParameterDataChart2;
                }

                reportData = {
                    reports: {
                        months: reportDataMonths1,
                        values: reportDataValues1                    
                    },
                    cases: {
                        months: reportDataMonths2,
                        values: reportDataValues2
                    }
                };

                const lineChart1ProcessedData = {
                    type: 'line',
                    data: {
                        labels: monthParameterDataChart1,
                        datasets: [{
                            label: CHART_LABEL_NAMES.reportChart,
                            data: dataParameterDataChart1,
                            fill: false,
                            borderColor: 'rgb(190, 97, 149)',
                            tension: 0.1
                        }]
                    }, options: LINE_CHART_OPTIONS
                }

                const lineChart2ProcessedData = {
                    type: 'line',
                    data: {
                        labels: monthParameterDataChart2,
                        datasets: [{
                            label: CHART_LABEL_NAMES.caseChart,
                            data: dataParameterDataChart2,
                            fill: false,
                            borderColor: 'rgb(190, 97, 149)',
                            tension: 0.1
                        }]
                    }, options: LINE_CHART_OPTIONS
                }

                return [lineChart1ProcessedData, lineChart2ProcessedData];

            } else {

                // DATOS PARA TIPOS DE RIESGO
                const riskTypeRawData = data.tipos_riesgo;
                let labelParameterRiskTypeRawData = [];
                let dataParameterRiskTypeRawData = [];
                for (let Elem of riskTypeRawData) {
                    labelParameterRiskTypeRawData.push(Elem.tipo_riesgo);
                    dataParameterRiskTypeRawData.push(parseInt(Elem.num_reportes));
                }

                const riskTypeStructuredData = {
                    type: 'pie', data: {
                        labels: labelParameterRiskTypeRawData,
                        datasets: [{
                            label: CHART_LABEL_NAMES.riskTypeChart,
                            data: dataParameterRiskTypeRawData,
                            backgroundColor: RISK_TYPE_COLOR,
                            hoverOffset: 4
                        }]
                    }, options: PIE_CHART_OPTIONS
                };

                // DATOS PARA TIPOS DE DATO
                const dataTypeRawData = data.tipos_archivo;
                let labelParameterDataTypeRawData = [];
                let dataParameterDataTypeRawData = [];
                for (let Elem of dataTypeRawData) {
                    labelParameterDataTypeRawData.push(Elem.tipo_archivo);
                    dataParameterDataTypeRawData.push(parseInt(Elem.num_evidencias));
                }

                const dataTypeStructuredData = {
                    type: 'pie', data: {
                        labels: labelParameterDataTypeRawData,
                        datasets: [{
                            label: CHART_LABEL_NAMES.dataTypeChart,
                            data: dataParameterDataTypeRawData,
                            backgroundColor: DATA_TYPE_PALETTE,
                            hoverOffset: 4
                        }],
                    }, options: PIE_CHART_OPTIONS
                };

                // DATOS PARA ESTADOS DE CASO
                const caseStateRawData = data.estados_casos;
                let labelParameterCaseStateRawData = [];
                let dataParameterCaseStateRawData = [];
                for (let Elem of caseStateRawData) {
                    labelParameterCaseStateRawData.push(Elem.estado);
                    dataParameterCaseStateRawData.push(parseInt(Elem.num_casos));
                }

                const caseStateStructuredData = {
                    type: 'pie', data: {
                        labels: labelParameterCaseStateRawData,
                        datasets: [{
                            label: CHART_LABEL_NAMES.caseStateChart,
                            data: dataParameterCaseStateRawData,
                            hoverOffset: 4
                        }]
                    }, options: PIE_CHART_OPTIONS
                };

                // DATOS PARA ESTADOS DE REPORTE
                const reportStateRawData = data.estados_reportes;
                let labelParameterReportStateRawData = [];
                let dataParameterReportStateRawData = [];
                for (let Elem of reportStateRawData) {
                    labelParameterReportStateRawData.push(Elem.estado);
                    dataParameterReportStateRawData.push(parseInt(Elem.num_reportes));
                }

                const reportStateStructuredData = {
                    type: 'pie', data: {
                        labels: labelParameterReportStateRawData,
                        datasets: [{
                            label: CHART_LABEL_NAMES.reportStateChart,
                            data: dataParameterReportStateRawData,
                            hoverOffset: 4
                        }]
                    }, options: PIE_CHART_OPTIONS
                };

                // DE BARRAS
                const simpleRawData = data.simples;
                let labelParameterSimpleRawData = [];
                let dataParameterSimpleRawData = [];
                for (let key of Object.keys(simpleRawData)) {
                    labelParameterSimpleRawData.push(key);
                    dataParameterSimpleRawData.push(parseInt(simpleRawData[key]));
                }

                const simpleStructuredData = {
                    type: 'bar', data: {
                        labels: labelParameterSimpleRawData,
                        datasets: [{
                            label: CHART_LABEL_NAMES.simpleChart,
                            data: dataParameterSimpleRawData,
                            backgroundColor: EVENT_COLOR,
                            borderWidth: 1
                        }]
                    },
                    options: BAR_CHART_OPTIONS
                };

                const discardedRawData = data.descartadas;
                let labelParameterDiscardedRawData = ["num_descartadas"];
                let dataParameterDiscardedRawData = [parseInt(discardedRawData[0].num_descartadas)];

                const discardedStructuredData = {
                    type: 'bar', data: {
                        labels: labelParameterDiscardedRawData,
                        datasets: [
                            {
                                label: CHART_LABEL_NAMES.discardedChart,
                                data: dataParameterDiscardedRawData,
                                backgroundColor: [DISCARD_COLOR],
                                borderWidth: 1
                            }
                        ]
                    },
                    options: BAR_CHART_OPTIONS
                };

                reportData = {
                    reports: reportData.reports,
                    cases: reportData.cases,
                    riskTypes: {
                        labels: labelParameterRiskTypeRawData,
                        values: dataParameterRiskTypeRawData
                    },
                    dataTypes: {
                        labels: labelParameterDataTypeRawData,
                        values: dataParameterDataTypeRawData
                    },
                    caseStates: {
                        labels: labelParameterCaseStateRawData,
                        values: dataParameterCaseStateRawData
                    },
                    reportStates: {
                        labels: labelParameterReportStateRawData,
                        values: dataParameterReportStateRawData
                    },
                    simples: {
                        labels: labelParameterSimpleRawData,
                        values: dataParameterSimpleRawData
                    },
                    discarded: {
                        value: parseInt(discardedRawData[0].num_descartadas)
                    }
                };

                return [riskTypeStructuredData, dataTypeStructuredData, caseStateStructuredData,
                    reportStateStructuredData, simpleStructuredData, discardedStructuredData];
            }
        } else {
            return null;
        }
    }

    /**
     * Función que contiene al flujo superficial de acciones cuando se cambia el filtro de estadísticas.
     * @author ariel.teruel@unah.hn
     * @version 3.0
     * @date 2026/04/09
     * @since 2026/04/07
     * @param {HTMLInputElement} toggleButton El botón con sus propiedades
     * @return {void} Sólamente altera las propiedades del objeto 
     */
    async toggleButtonAction (toggleButton = new HTMLInputElement) {
        
        let param;

        this.customFilterButton.disabled = true;
        this.buttons.forEach((input) => {
            input.disabled = true;
        });

        if (toggleButton.id === "custom-period-button") {

            const startDate = this.dateFilter[0].value;
            const endDate = this.dateFilter[1].value;

            if (startDate >= endDate || startDate === "" || endDate === "") {
                renderErrorToast("Debe ingresar dos valores de fecha. La fecha inicial debe ser mayor a la fecha final.");
                this.buttons.forEach((input) => {
                    input.disabled = false;
                });
                this.customFilterButton.disabled = false;
                return;
            }

            param = `startDate=${this.dateFilter[0].value}&endDate=${this.dateFilter[1].value}`;
        
        } else {

            param = parseInt(toggleButton.id.split("-")[1]);
        }
        
        const structuredData = await this.obtainProcessedChartData(param);

        if (structuredData !== null) {
            this.filteredChartDraw(structuredData);
            this.filterSetting = typeof param === "number" ? param : 4;
        }

        this.buttons.forEach((input) => {
            input.disabled = false;
        });
        this.customFilterButton.disabled = false;
    }

    /**
     * Esencialmente su función es la de escoger entre dibujar por primera vez los gráficos o actualizarlos.
     * Actualiza las propiedades referentes a los gráficos de filtro.
     * @author ariel.teruel@unah.hn
     * @version 2.0
     * @date 2026/04/08
     * @since 2026/04/07
     * @param {Array} structuredData Contiene el valor "data" esperado por un constructor de un Chart
     * @return {void} Sólamente altera las propiedades del objeto
     */
    filteredChartDraw(structuredData = []) { 

        const periodDiv = this.querySelectorAll(".period-chart");
        
        if (this.filterSetting === 0) {
            // Dibuja por primera vez los gráficos
            const periodHeader = this.querySelector("#period-header");

            this.labels.forEach(label => {
                label.classList.remove("visually-hidden");
            });
            
            this.canvasDiv.forEach(canvas => {
                canvas.classList.add("border");
            });

            this.pieChart1 = new Chart(this.querySelector("#pie-chart-1"), structuredData[0]);
            this.pieChart2 = new Chart(this.querySelector("#pie-chart-2"), structuredData[1]);
            this.pieChart3 = new Chart(this.querySelector("#pie-chart-3"), structuredData[2]);
            this.pieChart4 = new Chart(this.querySelector("#pie-chart-4"), structuredData[3]);
            this.barChart1 = new Chart(this.querySelector("#bar-chart-1"), structuredData[4]);
            this.barChart2 = new Chart(this.querySelector("#bar-chart-2"), structuredData[5]);
            periodHeader.textContent = "Datos del periodo";
            periodHeader.classList.add("appear");

            periodDiv.forEach(div => {
                div.classList.add("appear");
            });

        } else {
            
            // Actualiza los gráficos 
            this.pieChart1.data = structuredData[0].data;
            this.pieChart2.data = structuredData[1].data;
            this.pieChart3.data = structuredData[2].data;
            this.pieChart4.data = structuredData[3].data;
            this.barChart1.data = structuredData[4].data;
            this.barChart2.data = structuredData[5].data;
            this.pieChart1.update();
            this.pieChart2.update();
            this.pieChart3.update();
            this.pieChart4.update();
            this.barChart1.update();
            this.barChart2.update();
        }
    }
    

    /**
     * Este método no otorga funcionalidad nueva; encadena fetchChartData con structureChartData()
     * para que el "function caller" manipule datos y peticiones lo menos posible.
     * @author ariel.teruel@unah.hn
     * @version 2.0
     * @date 2026/04/07
     * @since 2026/04/06
     * @param {number || string} filter Uno de tres filtros posibles (o el filtro vacío, que realiza la petición por defecto), con uno de los valores de LLAVE establecidos en PERIOD_FILTER_ENG || una cadena con fecha final y fecha de inicio.
     * @returns {Array}  Un arreglo con los datos para cada gráfico
     */
    async obtainProcessedChartData (filter = 0) {
        
        // En el caso original, filter es un número. Sin embargo, para el filtro personalizado, 
        // directamente contiene los parámetros de la URL, siendo una cadena. Aunque esto no es ideal,
        // lo considero un homenaje a la naturaleza caótica y aterradora de JavaScript.
        // En caso de continuar el proyecto, esta incomodidad se corregiría.

        let fetchParam, structureChartDefault;
        structureChartDefault = false;
        if (filter === 0) {
            fetchParam = 'default';
            structureChartDefault = true;
        } else if (typeof filter === "number") {
            fetchParam = PERIOD_FILTER_ENG[filter];
        } else {
            fetchParam = filter;
        }

        let rawData, processedData;
        rawData = await this.fetchChartData(fetchParam);
        processedData = rawData !== null ? this.structureChartData(rawData.data, structureChartDefault) : null;
        
        return processedData;
    }

    /**
     * Método que se encarga de mandar a llamar al función print solo si están todos los graficos para el reporte.
     * 
     * @author cesarmarquez@unah.hn
     * @version 1.0
     * @date 2026/04/07
     * @since 2026/04/07
     * 
     * @returns {void} no retorna nada solo se encarga que si el usuario no ha indicado el periodo para ver los graficos no le permita hacerlo.
     */
    static showEjecReport(){
        if (!reportData.riskTypes) {
            renderErrorToast("Seleccioná un período primero para generar un reporte completo.");
            return;
        }else{
            window.print();
        }
    }

    /**
     * Método que se encarga de construir los elementos HTML correspondientes para el reporte de tipo cliente.
     * Asegurándose de añadirlo al DOM para una vez despues de mostrarlo con el .print() quitarlo del DOM.
     * 
     * @author cesarmarquez@unah.hn
     * @version 2.0
     * @date 2026/04/08
     * @since 2026/04/07
     * 
     * @returns {void} no retorna nada solo se encarga que si el usuario no ha indicado el periodo para ver los graficos no le permita hacerlo.
     */
    static buildReportClient(){

        if (!reportData.riskTypes) {
            renderErrorToast("Seleccioná un período primero para generar el reporte completo.");
            return;
        }

        const reportHTML = `
            <div id="client-report">
                <h2>Reporte Cliente</h2>
                <hr>
                <h5>Reportes</h5>
                <table>
                    <tr>
                        <th>Mes</th>
                        <th>Numero de reportes</th>
                    </tr>
                    ${reportData.reports.months.map((month, i) => `
                        <tr>
                            <td>${month}</td>
                            <td>${reportData.reports.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Casos de riesgo ocupacional</h5>
                <table>
                    <tr>
                        <th>Mes</th>
                        <th>Numero de casos</th>
                    </tr>
                    ${reportData.cases.months.map((month, i) => `
                        <tr>
                            <td>${month}</td>
                            <td>${reportData.cases.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Tipos de riesgo</h5>
                <table>
                    <tr>
                        <th>Tipo de riesgo</th>
                        <th>Ocurrencias</th>
                    </tr>
                    ${reportData.riskTypes.labels.map((label, i) => `
                        <tr>
                            <td>${label}</td>
                            <td>${reportData.riskTypes.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Tipos de archivo (evidencias)</h5>
                <table>
                    <tr>
                        <th>Tipo de archivo</th>
                        <th>Ocurrencias</th>
                    </tr>
                    ${reportData.dataTypes.labels.map((label, i) => `
                        <tr>
                            <td>${label}</td>
                            <td>${reportData.dataTypes.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Estados de casos</h5>
                <table>
                    <tr>
                        <th>Estado de caso</th>
                        <th>Ocurrencias</th>
                    </tr>
                    ${reportData.caseStates.labels.map((label, i) => `
                        <tr>
                            <td>${label}</td>
                            <td>${reportData.caseStates.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Estados de reportes</h5>
                <table>
                    <tr>
                        <th>Estado de caso</th>
                        <th>Ocurrencias</th>
                    </tr>
                    ${reportData.reportStates.labels.map((label, i) => `
                        <tr>
                            <td>${label}</td>
                            <td>${reportData.reportStates.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Estadisticas simples</h5>
                <table>
                    ${reportData.simples.labels.map((label, i) => `
                        <tr>
                            <td>${label}</td>
                            <td>${reportData.simples.values[i]}</td>
                        </tr>
                    `).join('')}
                </table>
                <hr>
                <h5>Evidencias descartadas</h5>
                <p>Total: <strong>${reportData.discarded.value}</strong></p>
            </div>
        `;
        
        const div = document.createElement('div');
        div.innerHTML = reportHTML;
        document.body.appendChild(div);

        window.print();

        document.body.removeChild(div);

    }



    /**
     * Este método recibe datos con los tres filtros posibles y el retorno por defecto.
     * También maneja las excepciones relacionadas a este proceso.
     * @author ariel.teruel@unah.hn
     * @version 2.0
     * @date 2026/04/09
     * @sice 2026/04/06
     * @param {String} filter Uno de los filtros pre-definidos como constantes en el sistema. El flujo de datos no puede permitir un filtro inesperado. 
     * @returns {Promise} La respuesta procesada del servidor. Si no se puede obtener, retorna nulo.
     */
    async fetchChartData (filter = 'default') {
        
        let urlParams;
        if (filter === 'default') {
            urlParams = '';
        } else if (filter === PERIOD_FILTER_ENG[1] || filter === PERIOD_FILTER_ENG[2] || filter === PERIOD_FILTER_ENG[3]) {
            urlParams = `?period=${filter}`;
        } else {
            urlParams = `?${filter}`;
        }

        try {

            const response = await fetch(`${this.apiURL}${urlParams}`);
            const processedResponse = await response.json();
            if (!response.ok) {
                console.error(response);
                throw new ServerException(`Ocurrió un error crítico intentando acceder a los datos\n<b>(${response.statusText})</b>`);
            } else if (processedResponse.status === false) {
                throw new ServerException(`Ocurrió un error en el acceso a los datos:\n${processedResponse.message}`);
            }
            return processedResponse;
        } catch (error) {

            renderErrorToast(error.message);
            return null;
        }
    }
}

/**
 * Registra el elemento dashboard-display como la clase DashboardDisplay
 */
const registerDashboard = () => {
    customElements.define("dashboard-display", DashboardDisplay);
};

export { registerDashboard, DashboardDisplay };