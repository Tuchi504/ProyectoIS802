<?php

use PSpell\Config;

include_once __DIR__."/../Config/Configurations.php";
/**
 * Clase encargada de la validación  de archivos en el backend.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/03/08
 */
class ValidatorEvidence {

    /**
     * Valida si la extensión coincide con las categorías permitidas.
     */
    public static function isCorrectExtension(string $fileName, string $type): bool {
        $extension = pathinfo($fileName, PATHINFO_EXTENSION);

        return (isset(Configurations::FORMATS_EVIDENCE[$type]) && in_array(strtolower($extension), Configurations::FORMATS_EVIDENCE[$type]));
    }

    /**
     * Valida que el archivo no exceda el tamaño máximo permitido
     */
    public static function isValidSize(int $size): bool {
        return ($size > 0 && $size <= Configurations::MAX_FILE_SIZE);
    }

    /**
     * Valida que una la resolución de una imagen
     * @param string $tmpPath Ruta temporal del archivo
     */
    public static function isValidResolution(string $tmpPath): bool {
        $info = getimagesize($tmpPath);
        if (!$info){
            return false;
        } 

        $width = $info[0];
        $height = $info[1];

        return ($width >= Configurations::MIN_IMG_WIDTH && $height >= Configurations::MIN_IMG_HEIGHT);
    }

    /**
     * Valida si el archivo es realmente lo que dice ser (MIME type).
     */
    public static function isValidMimeType(string $tmpPath, string $typeMIME): bool {

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($tmpPath);

        return str_contains($mime, $typeMIME) !== false;
    }
}