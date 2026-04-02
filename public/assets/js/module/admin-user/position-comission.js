async function getPositions(url) {

    try {
        const response = await fetch(url,{
            method: 'GET'
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        let result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

const positionCheckboxGeneration = async (url) => {

    const positions = await getPositions(url);
    const n = positions.length;
    let result = ``;

    for (let i = 0; i < n; i++)  {
        
        let checkboxRole = 
        `<div class="form-check">
            <input class="form-check-input position-checkbox" type="checkbox" id="positionCheckbox-${positions[i].id}" value="${positions[i].id}">
            <label class="form-check-label" for="positionCheckbox-${positions[i].id}"><i class="positionsName">${positions[i].name}</i></label>
        </div>`;
        result = result.concat(checkboxRole);
    }    
    return result;
};

const memberTypeCheckboxGeneration = async (url) => {

    const membertypes = await getMemberTypes(url);
    const membertypesdata = membertypes.data;

    const n = membertypesdata.length;
    let result = ``;


    for (let i = 0; i < n; i++)  {
        
        let checkboxRole = 
        `<div class="form-check">
            <input class="form-check-input membertype-checkbox" type="checkbox" id="membertypeCheckbox-${membertypesdata[i].idMemberType}" value="${membertypesdata[i].idMemberType}">
            <label class="form-check-label" for="membertypeCheckbox-${membertypesdata[i].idMemberType}"><i class="membertypeName">${membertypesdata[i].name}</i></label>
        </div>`;
        result = result.concat(checkboxRole);
    }    
    return result;
};

async function getMemberTypes(url) {

    try {
        const response = await fetch(url,{
            method: 'GET'
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        let result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

export {getPositions,positionCheckboxGeneration,getMemberTypes,memberTypeCheckboxGeneration};