<?php 
include_once __DIR__."/../../classes/Utils/AcccesControl.php";
AcccesControl::checkAuth();
AcccesControl::checkPermission("Administrador de usuarios y roles");
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Administración de Usuarios - SIVISO</title>
    <link rel="stylesheet" href="../assets/css/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="../assets/css/admin-user/style.css">
    <link rel="shortcut icon" href="../assets/icon/siviso.ico" type="image/x-icon">
</head>

<body>
    <custom-navbar
        data-navbar-mode="private"
        data-logout-button-id="logout-button"
        data-api-url-logout="/api/login/delete/"
    ></custom-navbar>
        <main class="container">

            <div id="view-container" class="container container-fluid rounded border bg-white p-2 m-1">
                <h4>¡Bienvenido!</h4>
                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" role="switch" id="switch-inactives" disabled>
                    <label class="form-check-label" for="switchInactives"><i>Ver inactivos</i></label>
                </div>
                <user-container id="user-container" data-api-url="../api/users/get/users" data-page-number="1" boolean-active-users="true"></user-container>
                <button id="register-toggle-button" type="button" data-bs-toggle="modal" data-bs-target="#register-modal" class="btn btn-dark my-2">Registrar un nuevo usuario</button>
            </div>
        
        </main>

        <div id="register-modal" class="modal fade" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Registro de Usuario</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="register-modal" aria-label="Close"></button>
                    </div>

                    <register-form data-api-url="../api/users/post" data-firstname-input-id="firstNameID" data-middlename-input-id="middleNameID" data-surname-input-id="surnameID" 
                     data-secondsurname-input-id="secondSurnameID" data-email-input-id="emailID" data-password-input-id="passID" 
                     data-register-button-id="registerButtonID" role-data-url="../api/roles/get/index.php"></register-form>
                    
                </div>
            </div>
        </div>
        
        <div class="modal fade" id="modifyUsers" tabindex="-1" aria-labelledby="exampleModifyUsers" aria-hidden="true">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header d-flex align-items-center justify-content-between">
                        <div class="d-flex flex-column">
                            <h1 class="modal-title fs-5" id="titleUser"></h1>
                            <h3 class="modal-title fs-6 text-muted" id="idUser"></h3>
                        </div>
                        <button id="changerPositionsUser" data-bs-target="#modifyUsersPosition" data-bs-toggle="modal" class="btn btn-secondary">Cambiar puesto en la comisión</button>
                        <button id="desactivateUser" data-bs-target="#exampleModalToggle2" data-bs-toggle="modal" class="btn btn-danger">Desactivar Usuario</button>
                    </div>

                <change-roles 
                    role-data-url="../api/roles/get/index.php" position-data-url="../api/positions/get/index.php">
                </change-roles>

                <div class="modal-footer">
                    <button id="cancelEdit" type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar Modificación</button>
                    <button id="applyEdit" type="button" class="btn btn-primary">Aplicar cambios</button>
                </div>
                </div>
            </div>
        </div>
    <div class="modal fade" id="exampleModalToggle2" aria-hidden="true" aria-labelledby="exampleModalToggleLabel2" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5" id="exampleModalToggleLabel2">Confirmación de desactivación de usuario</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                Si está seguro de realizar esta acción oprima el boton de confirmar, sino puede volver a la ventana anterior.
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" data-bs-target="#modifyUsers" data-bs-toggle="modal">Volver</button>
                <button id="confirmationButton" class="btn btn-success">Confirmar</button>
            </div>
            </div>
        </div>
    </div>

        <div class="modal fade" id="modalSuccess" tabindex="-1">
            <div class="modal-dialog modal-sm">
                <div class="modal-content">
                    <div class="modal-body text-center py-4">
                        <i class="bi bi-check-circle text-success fs-1"></i>
                        <p class="mt-2 mb-0">¡Roles actualizados con exito!</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal fade" id="modifyUsersPosition" tabindex="-1" aria-labelledby="exampleModifyUsersPosition" aria-hidden="true">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header d-flex align-items-center justify-content-between">
                        <div class="d-flex flex-column">
                            <h1 class="modal-title fs-5" id="titleUser"></h1>
                            <h3 class="modal-title fs-6 text-muted" id="idUser"></h3>
                        </div>
                    </div>
                    <change-positions 
                        position-data-url="../api/positions/get/index.php" membertype-data-url="../api/menbers-type/get/index.php">
                    </change-positions>
                    <div class="modal-footer">
                        <button class="btn btn-primary" data-bs-target="#modifyUsers" data-bs-toggle="modal">Volver</button>
                        <button id="confirmationChangePositionButton" class="btn btn-success">Realizar cambio de puesto</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal fade" id="modifyUserDeactivated" tabindex="-1" aria-labelledby="exampleModifyUsers" aria-hidden="true">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header d-flex align-items-center justify-content-between">
                        <div class="d-flex flex-column">
                            <h1 class="modal-title fs-5" id="titleUser"></h1>
                            <h3 class="modal-title fs-6 text-muted" id="idUser"></h3>
                        </div>
                    </div>
                    <div class="modal-body text-center py-4">
                        <button class="btn btn-info btn-lg" id="buttonReactiveUser">Reactivar Usuario</button>
                    </div>
                    <div class="modal-footer">
                        <button id="cancelEdit" type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar Modificación</button>
                    </div>
                </div>
            </div>
        </div>

    <script type="module" src="../assets/js/module/admin-user/main-admin.js"></script>
    <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
    </body>

</html>