<?php

/**
 * Clase diseñada para la validación y limpieza de datos de entrada en el sistema RBD.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/02/03
 */
class Validator {

    /**
     * Valida si una cadena de texto cumple con el formato estándar de un correo electrónico.
     * @version 1.0
     * @param string $email La dirección de correo electrónico a validar.
     * @since 2026/02/03
     * @return bool Retorna true si el formato es válido, de lo contrario false.
     */
    public static function isEmail(string $email) : bool {
        $pattern = "/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)*@[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)*\.[a-zA-Z]{2,5}$/";
        return (bool) preg_match($pattern, $email);
    }

    /**
     * Sanitiza una cadena de texto eliminando etiquetas HTML y caracteres especiales de riesgo mediante expresiones regulares.
     * @version 1.0
     * @param string $text El texto original que puede contener etiquetas o caracteres no deseados.
     * @since 2026/02/03
     * @return string El texto procesado y limpio de marcas HTML.
     */
    public static function clearHTML(string $text) : string {

        $pattern = "/(<[!\/]?\w*(\s\w+(=[\"`][^\"`]*[\"`])?)*\s?>|([`\":;]+))/";
        
        $text = preg_replace($pattern, "", $text);
        
        return $text;
    }

    /**
     * Verifica si una cadena de texto está compuesta exclusivamente por caracteres numéricos.
     * @version 1.0
     * @param string $value Valor a evaluar.
     * @since 2026/02/03
     * @return bool True si la cadena es puramente numérica.
     */
    public static function isNumber(string $value) : bool {
        $pattern = "/^[0-9]+$/";
        return (bool) preg_match($pattern, $value);
    }


    public static function toBoolean(?string $value) : bool {

        if ($value === null) {
            return false;
        }

        $value = trim(strtolower($value));

        if (preg_match('/^(true|1)$/', $value)) {
            return true;
        }

        if (preg_match('/^(false|0)$/', $value)) {
            return false;
        }

        return false;
    }
}