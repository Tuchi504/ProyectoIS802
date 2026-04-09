// En esencia un tipo enum que contiene las configuraciones posibles para la obtención de estadísticas
const PERIOD_FILTER = Object.freeze({
    0: "default",
    1: "MES",
    2: "SEMESTRE",
    3: "AÑO",
    4: "custom"
});

const PERIOD_FILTER_ENG = Object.freeze({
    0: "default",
    1: "MONTH",
    2: "SEMESTER",
    3: "YEAR",
    4: "custom"
})

// Estos objetos contienen las configuraciones usadas en los gráficos
const PIE_CHART_OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
    animations: {
        radius: {
            duration: 800,
            easing: 'easeInOutCubic',
            from: 0
        }
    }
}

const LINE_CHART_OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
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


const BAR_CHART_OPTIONS = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
        y: {
            beginAtZero: true
        }
    }
}


// Nombres para cada gráfico
const CHART_NAMES = Object.freeze({
    reportChart: "Número de reportes por mes",
    caseChart: "Número de casos por mes",
    riskTypeChart: "Tipos de riesgo más frecuentes en el periodo",
    dataTypeChart: "Tipos de dato más registrados en el periodo",
    caseStateChart: "Estados de caso más comunes en el periodo",
    reportStateChart: "Estados de reporte más frecuentes en el periodo",
    simpleChart: "Conteo de eventos de casos en el periodo",
    discardedChart: "Descartes en el periodo"
})

const CHART_LABEL_NAMES = Object.freeze({
    reportChart: "Número de reportes",
    caseChart: "Número de casos",
    riskTypeChart: "Tipo de riesgo",
    dataTypeChart: "Tipo de dato",
    caseStateChart: "Estado de caso",
    reportStateChart: "Estado de reporte",
    simpleChart: "Número de eventos",
    discardedChart: "Número"
})

// Colores pre-determinados
const RISK_TYPE_COLOR = [
                            'rgb(152, 22, 50)',
                            'rgb(220, 143, 43)',
                            'rgba(251, 213, 0, 0.98)',
                            'rgba(93, 152, 255, 0.71)',
                            'rgb(173, 86, 255)',
                            'rgb(168, 168, 168)',
                            'rgba(148, 215, 226, 0.78)'
                        ];

const DATA_TYPE_PALETTE = [
                                'rgb(255, 0, 0)', 'rgb(0, 128, 255)', 'rgb(0, 255, 0)', 'rgb(128, 0, 255)'
                        ];

const DISCARD_COLOR = ['rgb(129, 225, 214)'];
const EVENT_COLOR = ['rgb(214, 176, 214)', 'rgb(174, 225, 135)', 'rgb(145, 191, 205)', 'rgb(225, 218, 177)'];

export {PERIOD_FILTER, PERIOD_FILTER_ENG, PIE_CHART_OPTIONS, RISK_TYPE_COLOR, LINE_CHART_OPTIONS, BAR_CHART_OPTIONS, CHART_NAMES,
    DATA_TYPE_PALETTE, CHART_LABEL_NAMES, DISCARD_COLOR, EVENT_COLOR
};