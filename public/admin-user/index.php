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
        
        <nav class="navbar navbar-expand fixed-top bg-light border border-bottom border-light-subtle" id="menuTray">
                <div class="container-fluid">
                    <a class="nav-item navbar-start"> 
                        <img src="../assets/img/menu-icons/menu-tray.png" class="img-fluid" id="menu-button" alt="Menú principal"> 
                    </a>
                    <span class="navbar-text navbar-center" id="current-menu-text">
                        GESTIÓN DE USUARIOS
                    </span>
                    <a class="nav-item nav-link navbar-end"> 
                        <img src="../assets/img/menu-icons/logout-icon.png" class="img-fluid me-2" id="logout-button" alt="Cerrar sesión" href=""> 
                    </a>
                </div>
        </nav>
        
        <main class="container">

            <div id="view-container" class="container container-fluid rounded border bg-white p-2 m-1">
                
                <h4>Bienvenido, [USER].</h4>
                <p>Actualmente hay <b>[N]</b> usuarios activos y <b>[M]</b> usuarios inactivos.</p>
                <div class="form-check form-switch">
                    <input class="form-check-input" type="checkbox" role="switch" id="showInactiveToggle">
                    <label class="form-check-label" for="showInactiveToggle"><i>Incluir usuarios inactivos</i></label>
                </div>

                <div id="users-container" class="container container-fluid bg-light rounded border border-2 py-2">

                    <div class="list-group">
                        <a href="" class="list-group-item list-group-item-action" aria-current="true">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 1</h5>
                                <small>hace 2 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small>And some small print.</small>

                        </a>
                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 2</h5>
                                <small class="text-body-secondary">hace 3 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>

                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 3</h5>
                                <small class="text-body-secondary">hace 4 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>

                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 4</h5>
                                <small class="text-body-secondary">hace 5 meses</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>

                        <a href="#" class="list-group-item list-group-item-action">

                            <div class="d-flex w-100 justify-content-between">
                                <h5 class="mb-1">USUARIO 5</h5>
                                <small class="text-body-secondary">hace 1 año</small>
                            </div>

                            <p class="mb-1">Some placeholder content in a paragraph.</p>
                            <small class="text-body-secondary">And some muted small print.</small>

                        </a>
                        
                    </div>

                </div>
                <button type="button" data-bs-toggle="modal" data-bs-target="#register-modal" class="btn btn-dark my-2">Registrar un nuevo usuario</button>
            </div>
        
        </main>

        <div id="register-modal" class="modal fade" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Registro de Usuario</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="register-modal" aria-label="Close"></button>
                    </div>

                    <register-form data-api-url="/api/users/post" data-firstname-input-id="firstNameID" data-middlename-input-id="middleNameID" data-surname-input-id="surnameID" 
                     data-secondsurname-input-id="secondSurnameID" data-email-input-id="emailID" data-password-input-id="passID" 
                     data-register-button-id="registerButtonID"></register-form>
                    
                </div>
            </div>
        </div>
    
    <script type="module" src="../assets/js/module/admin-user/main-admin.js"></script>
    <script src="../assets/js/bootstrap/bootstrap.bundle.min.js"></script>
    </body>

    <!--
        TAREAS:
            -Poblar el HTML dinámicamente con información de la base de datos
                -(HECHO)       Recoger IDs y nombres de roles de la base
                -Recoger información de usuarios existentes de la base
                -Mostrar el nombre del módulo actual dinámicamente en el Navbar
            -Otras funcionalidades generales (menú, cerrar sesión)
            -Agregar modal que despliega información al seleccionarse un usuario ya existente y permite modificar sus roles / desactivar su cuenta
            -En general: las peticiones HTML 
    -->

</html>