// Nombres usados para mostrar estadísticas de mes
const MONTHS = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO',
                'JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];

// En esencia un tipo enum que contiene las configuraciones posibles para la obtención de estadísticas
const PERIOD_FILTER = Object.freeze({
    0: "default",
    1: "MES",
    2: "SEMESTRE",
    3: "AÑO"
});

const PERIOD_FILTER_ENG = Object.freeze({
    0: "default",
    1: "MONTH",
    2: "SEMESTER",
    3: "YEAR"
})

export {MONTHS, PERIOD_FILTER, PERIOD_FILTER_ENG};