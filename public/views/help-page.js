export default () => {
    let view_help_page = `
        <h1>Hola Ing. Inestroza</h1>
    `;

    let div = document.createElement("div");

    div.innerHTML = view_help_page;
    
    return div;
};