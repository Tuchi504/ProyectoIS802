
const convertUTCToHondurasTime = (dateString) => {
    const utcDate = new Date(dateString.replace(' ', 'T') + 'Z');
    const hondurasDate = utcDate.toLocaleString('es-HN', { timeZone: 'America/Tegucigalpa' });
    return hondurasDate;
}

const convertHondurasTimetoUTC = (dateString, isEndDate) => {

    let localDateWithHour;
    if (isEndDate) {

        localDateWithHour = `${dateString}T23:59:59`;
    } else {

        localDateWithHour = `${dateString}T00:00:00`;
    }

    const localDate = new Date(localDateWithHour);

    const hourOffset = 6 * 60 * 60 * 1000; //6 horas

    const utcDate = new Date(localDate.getTime() + hourOffset);
    console.log("Fecha local: ",localDate);
    console.log("UTC date:",utcDate.toISOString());
    return utcDate.toISOString();
}

export { convertUTCToHondurasTime, convertHondurasTimetoUTC };
