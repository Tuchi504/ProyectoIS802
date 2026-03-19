<?php

/**
 * Clase de utilidad para estandarizar las respuestas de error y mensajes del sistema.
 * @author agblandin@unah.hn
 * @version 1.1
 * @since 2026/02/05
 */
class Response{

    /**
     * Genera una estructura de arreglo para mensajes de error o estados personalizados.
     * @version 1.0
     * @param bool $status Estado de la operación.
     * @param string $message Mensaje descriptivo del error.
     * @since 2026/02/05
     * @return array Estructura con status y mensaje.
     */
    public static function errorMessage(bool $status,string $message):array{
        return [
            "status"=>$status,
            "message"=>$message
        ];
    }

    /**
     * Retorna una respuesta JSON predefinida para peticiones con métodos HTTP no permitidos.
     * @version 1.0
     * @since 2026/02/05
     */
    public static function errorMethod(){
        return json_encode([
            "status"=>false,
            "message"=>"Método incorrecto"
        ]);
    }

}