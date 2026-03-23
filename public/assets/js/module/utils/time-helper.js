
const convertUTCToHondurasTime = (dateString) => {
    const utcDate = new Date(dateString.replace(' ', 'T') + 'Z');
    const hondurasDate = utcDate.toLocaleString('es-HN', { timeZone: 'America/Tegucigalpa' });
    return hondurasDate;
}

export { convertUTCToHondurasTime };
