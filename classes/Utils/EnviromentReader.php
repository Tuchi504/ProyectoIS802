<?php

/**
 * Clase encargada de la lectura y procesamiento de archivos de configuración de entorno (.env).
 * @author jose.inestroza@unah.edu.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/02/28
 */
class EnviromentReader {

    /**
     * Lee un archivo de texto línea por línea para extraer pares clave-valor separados por el signo =.
     * @author jose.inestroza@unah.edu.hn
     * @version 1.0
     * @since 2026/03/02
     * @param string $fileName Ruta del archivo .env a procesar.
     * @return array Arreglo asociativo
     */
    public static function read(string $fileName = __DIR__ . "/../../.env") : array {

        $content = file($fileName);
        $result = [];

        foreach($content as $line) {

            if(str_contains($line, "=")) {

                $parts = explode("=", $line, 2);

                if(sizeof($parts) == 2) {

                    [$key, $value] = $parts;
                    $result[$key] = $value;
                }
            }
        }
        return $result;
    }
}