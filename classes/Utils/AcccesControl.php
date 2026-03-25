<?php

/**
 * Clase  encargada de centralizar el control de acceso y la seguridad de las rutas.
 * Proporciona métodos estáticos para verificar la identidad del usuario y sus privilegios específicos.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/03/01
 */
class AcccesControl{

    /**
     * Valida si existe una sesión activa y autenticada en el servidor.
     * Si el usuario no está autenticado, interrumpe la ejecución y retorna un error en formato JSON.
     * @author agblandin@unah.hn
     * @version 2.0
     * @since 2026/02/28
     */
    public static function checkAuth(){

        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        if(!isset($_SESSION["AUTH"]) || $_SESSION["AUTH"] !== true){
           header("Location: /login/");
            exit();
        }
    }

    /**
     * Verifica si el usuario actual posee un permiso específico dentro de su lista de privilegios.
     * @author agblandin@unah.hn
     * @version 1.2
     * @since 2026/03/01
     * @param string $permission El nombre del permiso o funcionalidad que se desea validar.
     */
    public static function checkPermission(string $rol){

        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $roles = $_SESSION["ROLES"];
        $acces = false;
        foreach( $roles as $rolSession){
            if($rolSession == trim($rol)){
                $acces = true;
                break;
            }
        }
        if(!$acces){
           header("Location: /login/");
           exit();
        }

    }

}