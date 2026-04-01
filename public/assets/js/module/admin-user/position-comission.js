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
            <input class="form-check-input role-checkbox" type="checkbox" id="roleCheckbox-${positions[i].id}" value="${positions[i].id}">
            <label class="form-check-label" for="roleCheckbox-${positions[i].id}"><i class="rolesName">${positions[i].name}</i></label>
        </div>`;
        result = result.concat(checkboxRole);
    }    
    return result;
};

export {getPositions,positionCheckboxGeneration};