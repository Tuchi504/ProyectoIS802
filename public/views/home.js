export default () => {
    let view_home = `
        <h1>Holaaaaaa</h1>
    `;

    let div = document.createElement("div");

    div.innerHTML = view_home;
    
    return div;
};