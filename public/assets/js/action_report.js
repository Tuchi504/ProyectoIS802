class action_report{

static multipleArchives=[];    

static async validatePixels(){

    for (const archive of action_report.multipleArchives) {
        
        if(validatorReport.img_format(archive.name)){
            const dim = await action_report.getDimensions(archive);

            if (dim.widthimg < 640 || dim.heightimg<480){
                return false;
            }else if(dim.widthimg>4000 || dim.heightimg>3000){
                return false;
            }
        }

    }
    return true;
}

static async validateVideo() {
    for (const archive of action_report.multipleArchives) {
        if (validatorReport.vid_format(archive.name)) {
            const duration = await action_report.getVideoDuration(archive);

            if (duration > 60) {
                return false;
            }
        } 
    }
    return true;
}

static async validateAudio() {
    for (const archive of action_report.multipleArchives) {
        if (validatorReport.aud_format(archive.name)) {
            const duration = await action_report.getAudioDuration(archive);

            if (duration > 60) {
                return false;
            }
        }
    }
    return true;
}


static getVideoDuration(archive) {
    return new Promise((resolve) => {
        const video = document.createElement('video');
        video.preload = 'metadata'; 
        video.onloadedmetadata = () => {
            window.URL.revokeObjectURL(video.src);
            resolve(video.duration); 
        };
        video.src = URL.createObjectURL(archive);
    });
}

static getDimensions(archive) { 
    return new Promise((resolve) => { 
        const url = URL.createObjectURL(archive);
        const img = new Image(); 
        img.onload = () => { 
            const dimensions = { 
                widthimg: img.width, 
                heightimg: img.height, 
            }; 
            URL.revokeObjectURL(url); 
            resolve(dimensions); 
        };

        img.src = url; 
    }); 
}

static getAudioDuration(archive) {
    return new Promise((resolve) => {
        const audio = new Audio();
        
        audio.onloadedmetadata = () => {
            window.URL.revokeObjectURL(audio.src);
            resolve(audio.duration); 
        };
        audio.src = URL.createObjectURL(archive);
    });
}

static showFiles(containerArchives, event) {

    Array.from(event.target.files).forEach(archive => {
        const item = document.createElement("div");
        item.className = "archive-item d-flex align-items-center p-2 mb-2";

        item.innerHTML = `
            <i class="bi bi-archive me-2"></i>
            <span>${archive.name}</span>
            `;
        
        containerArchives.appendChild(item);
        
        action_report.multipleArchives.push(archive);

    });

}

static showVideos(containerArchives, event) {

    Array.from(event.target.files).forEach(archive => {
        const item = document.createElement("div");
        item.className = "archive-item d-flex align-items-center p-2 mb-2";

        item.innerHTML = `
            <i class="bi bi-file-earmark-play-fill me-2"></i>
            <span>${archive.name}</span>
            `;
        
        containerArchives.appendChild(item);    
        action_report.multipleArchives.push(archive);

    });
}

static showAudios(containerArchives, event) {

    Array.from(event.target.files).forEach(archive => {
        const item = document.createElement("div");
        item.className = "archive-item d-flex align-items-center p-2 mb-2";

        item.innerHTML = `
            <i class="bi bi-file-earmark-music-fill me-2"></i>
            <span>${archive.name}</span>
            `;
        
        containerArchives.appendChild(item);
        action_report.multipleArchives.push(archive);    
    });
}

static async send(content_box, event){
    let checker = true;

    let TextArea = content_box.querySelectorAll("textarea");

    action_report.multipleArchives.forEach(archive => {
        if(archive.size>100*1024*1024){
            checker = false;
        }
    });

    const verifierPixels = await action_report.validatePixels();

    const verifierDurationVideos = await action_report.validateVideo();

    const verifierDurationAudios = await action_report.validateAudio();

    let description = TextArea[0].value;

    if(validatorReport.html_format(description)){
        console.log("no se vale");
    }

    if(verifierPixels==false){
       console.log("los pixeles estan malos");
    }

    if(verifierDurationVideos==false){
        console.log("la duracion del video es muy larga");
    }

    if(verifierDurationAudios==false){
        console.log("La duracion del audio es muy larga")
    }

}


}