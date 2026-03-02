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

        session_start();

        if(!isset($_SESSION["auth"])){
            echo json_encode([
                "success"=>false,
                "message"=>"Debe iniciar sesión primero"
            ]);
            exit;
        }
    }

    /**
     * Verifica si el usuario actual posee un permiso específico dentro de su lista de privilegios.
     * Utiliza la sesión activa para contrastar el permiso solicitado contra los permisos almacenados.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     * @param string $permission El nombre del permiso o funcionalidad que se desea validar.
     * @return void Finaliza la ejecución si el permiso no es encontrado o no tiene acceso.
     */
    public static function checkPermission(string $permission){

        session_start();

        if(!isset($_SESSION["permissions"]) || !in_array($permission, $_SESSION["permissions"])){
            echo json_encode([
                "success"=>false,
                "message"=>"Permiso denegado"
            ]);
            exit;
        }
    }
}