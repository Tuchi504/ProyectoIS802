export default () => {
    let view_home = `
        <landing-page
        data-image-previous-id="imgPREV"
        data-image-next-id="imgNEXT"
        data-image-central-id="imgRisk"
        data-button-prev-id="buttonPrev"
        data-button-next-id="buttonNext"
        data-text-title-risk-id="titleRisk"
        data-text-description-risk-id="descriptionRisk"
    ></landing-page> 
    `;

    let div = document.createElement("div");

    div.innerHTML = view_home;
    
    return div;
};