<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar sesión - SIVISO</title>
    <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="../assets/css/login/style.css">
    <link rel="shortcut icon" href="../assets/icon/siviso.ico" type="image/x-icon">
</head>
<body>
    <custom-navbar
        data-navbar-mode="public"
    ></custom-navbar>
    <login-form data-api-url="/api/login/post/" data-email-input-id="emailInput" data-password-input-id="passwordInput"
        data-login-button-id="loginButton"></login-form>
    <script type="module" src="../assets/js/module/login/main-login.js"></script>
    <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
</body>

</html>