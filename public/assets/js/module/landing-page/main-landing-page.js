import {renderLandingPage} from "./landing-page.js";
import ActionLandingPage from "./ActionLandingPage.js";

let aIndex = 0;

const [
    imgRisk,
    imgPrev,
    imgNXT,
    titleRisk,
    descriptionRisk,
    buttonNxt,
    buttonPrev
] = await renderLandingPage();


buttonNxt.addEventListener("click", () => {
    let direction = 'next';
    aIndex++;
    if(aIndex>6){
        aIndex = 0;
        ActionLandingPage.showRisks(imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,aIndex,direction);
    }else{
        ActionLandingPage.showRisks(imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,aIndex,direction);
    }
});

buttonPrev.addEventListener("click", () => {
    let direction = 'prev';
    aIndex--;
    if(aIndex<0){
        aIndex = 6;
        ActionLandingPage.showRisks(imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,aIndex,direction);
    }else{
        ActionLandingPage.showRisks(imgRisk,imgPrev,imgNXT,titleRisk,descriptionRisk,aIndex,direction);
    }
});