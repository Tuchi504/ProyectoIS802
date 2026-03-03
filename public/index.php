<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/css/report-form.css">
    <link rel="stylesheet" href="assets/css/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/bootstrap/bootstrap-icons.css">
    <title>Sistema de reportes anónimos</title>
</head>
<body>
    <report-form
        data-content-box-id="contentBox"
        data-description-text-area-id="descriptionTextArea"
        data-input-capturator-file-id="inputCapturatorFile"
        data-input-capturator-video-id="inputCapturatorVideo"
        data-input-capturator-audio-id="inputCapturatorAudio"
        data-container-showman-id="containerShowman"
        data-submit-button-id="submitButton"
    ></report-form>
    <script src="assets/js/bootstrap/bootstrap.bundle.min.js"> </script>
    <script type="module" src="assets/js/module/report-form/main-report.js"> </script>
</body>
</html>