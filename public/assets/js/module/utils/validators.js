
const isTitle = (title) => {

    if (title.length < 3 || title.length > 50) {
        return false;
    }

    const regex = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s.,\-:()]+$/;
    return regex.test(title);
}

const isDescription = (description) => {

    if (description.length < 10 || description.length > 500) {
        return false;
    }

    const regex = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s.,\-:()\n\r]+$/;
    return regex.test(description);
}

const isNumericId = (id) => {
    const regex = /^[0-9]+$/;
    return regex.test(id);
}

export { isTitle, isDescription, isNumericId };