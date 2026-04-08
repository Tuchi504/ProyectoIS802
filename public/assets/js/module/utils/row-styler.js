
const getRiskTypeBadge = (riskType) => {

    switch (riskType) {
        case "Mecánico":
            return "badge-risk-mecanico";
        case "Por incendio":
            return "badge-risk-incendio";
        case "Químico":
            return "badge-risk-quimico";
        case "Locativo":
            return "badge-risk-locativo";
        case "Por ruido":
            return "badge-risk-ruido";
        case "Por iluminación":
            return "badge-risk-iluminacion";
        case "Ergonómico":
            return "badge-risk-ergonomico";
    }
}

const getUrgencyLevelIcon = (caseUrgencyLevel) => {
    switch (caseUrgencyLevel) {
        case "Bajo":
            return "bi-arrow-down-circle-fill text-success";
        case "Medio":
            return "bi-arrow-right-circle-fill text-warning";
        case "Alto":
            return "bi-arrow-up-circle-fill text-danger";
    }
}

const getCaseStateBadge = (caseState) => {
    switch (caseState) {
        case "Nuevo":
            return "badge-new";
        case "Abierto":
            return "badge-open";
        case "En proceso":
            return "badge-in-process";
        case "Solucionado":
            return "badge-fixed";
        case "Anulado":
            return "badge-canceled";
        default:
            return "bg-secondary";
    }
}

const getReportStateBadge = (reportState) => {

    switch (reportState) {
        case "Nuevo":
            return "badge-new";
        case "Pendiente":
            return "badge-pending";
        case "Anexado a caso":
            return "badge-attached";
        case "Descartado":
            return "badge-discarded";
    }
}

export { getRiskTypeBadge, getUrgencyLevelIcon, getCaseStateBadge, getReportStateBadge };