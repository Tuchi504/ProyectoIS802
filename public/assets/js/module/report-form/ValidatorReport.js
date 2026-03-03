class ValidatorReport {

    static img_format(text="") {

        if(`${text}`.match(/.+\.(jpe?g|png)$/)){
        
            return true;
        }
        return false;
    }

    static vid_format(text="") {

        if(`${text}`.match(/.+\.(mp4)$/)||`${text}`.match(/.+\.(mov)$/)){
            
            return true;
        }
        return false;
    }

    static aud_format(text="") {

        if(`${text}`.match(/.+\.(mp3)$/)||`${text}`.match(/.+\.(wav)$/)){
            
            return true;
        }
        return false;
    }

    static html_format(text="") {

        if(`${text}`.match(/<[^>]+>/)){

            return true;
        }
        return false;
    }
}

export default ValidatorReport;