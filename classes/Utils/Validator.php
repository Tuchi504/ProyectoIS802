<?php

/**
 * Clase  diseñada para la validación y limpieza de datos de entrada.
 * Proporciona métodos basados en expresiones regulares para asegurar la integridad de la información.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/02/26
 * @date 2026/03/01
 */
class Validator {

    /**
     * Valida si una cadena de texto cumple con el formato estándar de un correo electrónico.
     * @author agblandin@unah.hn,jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/03/01
     * @param string $email La dirección de correo electrónico a validar.
     * @return bool Retorna true si el formato es válido, de lo contrario false.
     */
    public static function isEmail(string $email) : bool {
        $pattern = "/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)*@[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)*\.[a-zA-Z]{2,5}$/";
        return (bool) preg_match($pattern, $email);
    }

    /**
     * Sanitiza una cadena de texto eliminando etiquetas HTML y caracteres especiales de riesgo.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/28
     * @param string $text El texto original que puede contener etiquetas o caracteres no deseados.
     * @return string El texto procesado y limpio de marcas HTML.
     */
    public static function clearHTML(string $text) : string {

        $pattern = "/(<[!\/]?\w*(\s\w+(=[\"`][^\"`]*[\"`])?)*\s?>|([`\":;]+))/";
        
        $text = preg_replace($pattern, "", $text);
        
        return $text;
    }

    public static function isNumber(string $value) : bool {
        $pattern = "/^[0-9]+$/";
        return (bool) preg_match($pattern, $value);
    }
}