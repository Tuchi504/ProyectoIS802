import ValidatorReport from "./ValidatorReport.js";

class ActionReport {

    static multipleArchives=[];    

    static async validatePixels() {

        for (const archive of ActionReport.multipleArchives) {
        
            if(ValidatorReport.img_format(archive.name)) {
                
                const dim = await ActionReport.getDimensions(archive);

                if (dim.widthimg < 640 || dim.heightimg<480) {
                
                    return false;
                
                } else if(dim.widthimg>4000 || dim.heightimg>3000) {
                
                    return false;
                }
            }
        }
        return true;
    }

    static async validateVideo() {

        for (const archive of ActionReport.multipleArchives) {

            if (ValidatorReport.vid_format(archive.name)) {

                const duration = await ActionReport.getVideoDuration(archive);

                if (duration > 60) {
                    
                    return false;
                }
            } 
        }
        return true;
    }

    static async validateAudio() {

        for (const archive of ActionReport.multipleArchives) {

            if (ValidatorReport.aud_format(archive.name)) {

                const duration = await ActionReport.getAudioDuration(archive);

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
            
            ActionReport.multipleArchives.push(archive);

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
            ActionReport.multipleArchives.push(archive);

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
            ActionReport.multipleArchives.push(archive);    
        });
    }

    static async send(content_box, event){
        let checker = true;

        let textArea = content_box.querySelectorAll("textarea");

        ActionReport.multipleArchives.forEach(archive => {
            if(archive.size>100*1024*1024){
                checker = false;
            }
        });

        const verifierPixels = await ActionReport.validatePixels();

        const verifierDurationVideos = await ActionReport.validateVideo();

        const verifierDurationAudios = await ActionReport.validateAudio();

        let description = textArea[0].value;

        if (ValidatorReport.html_format(description)) {
            console.log("La descripción no puede contener código HTML");
        }

        if (verifierPixels==false) {
            console.log("La resolución de la imagen no es válida");
        }

        if (verifierDurationVideos==false) {
            console.log("La duración del video es muy larga");
        }

        if (verifierDurationAudios==false) {
            console.log("La duración del audio es muy larga")
        }
    }
}

export default ActionReport;