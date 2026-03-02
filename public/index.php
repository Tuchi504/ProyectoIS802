<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/css/report-form.css">
    <link rel="stylesheet" href="assets/css/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/bootstrap/bootstrap-icons.css">
    <title>Sistema de reportes anonimos</title>
</head>

<body>

    <div class="d-flex vh-100 flex-column justify-content-center align-items-center mb-4">
        <div id="content_box" class="centered-box p-3 rounded-4 ">
            <p>Ingrese una breve descripción de su reporte</p>
            <p>(opcional)</p>
            <textarea class="form-control my-2" id="exampleFormControlTextarea1" rows="5"></textarea>
            <p class="my-2">Ingrese una o varias evidencias de su reporte</p>
            <div id="showman" class="border border-2 rounded p-2 m-2 w-100 h-25 overflow-auto">
            </div>
            <div class="d-flex justify-content-evenly mt-4 w-100">
                <div class="bottons">
                    <label for="caputator_file" class="bi bi-upload" style="cursor: pointer;"></label>
                    <input type="file" id="caputator_file" multiple hidden>
                </div>
                <div class="bottons">
                    <label for="caputator_video" class="bi bi-camera-video" style="cursor: pointer;"></label>
                    <input type="file" id="caputator_video" accept="video/*" capture="environment" multiple hidden>
                </div>
                <div class="bottons">
                    <label for="caputator_audio" class="bi bi-mic" style="cursor: pointer;"></label>
                    <input type="file" id="caputator_audio" accept="audio/*" capture="user" multiple hidden>
                </div>
            </div>
        </div>
        <button id="submit_botton" type="button" class="btn btn-outline-secondary mt-2">
            Enviar reporte
        </button>
    </div>


    <script src="assets/js/bootstrap/bootstrap.bundle.min.js"> </script>
    <script src="assets/js/action_report.js"> </script>
    <script src="assets/js/main_report.js"> </script>
    <script src="assets/js/Validator_report.js"> </script>
    
</body>

</html>