<?php

use PSpell\Config;

include_once __DIR__."/../Config/Configurations.php";

/**
 * Clase encargada de la validación técnica y de seguridad de archivos de evidencia en el backend.
 * @author agblandin@unah.hn
 * @version 1.1
 * @since 2026/02/03
 */
class ValidatorEvidence {

    /**
     * Valida si la extensión del archivo coincide con las categorías y formatos permitidos en la configuración.
     * @version 1.0
     * @param string $fileName Nombre completo del archivo.
     * @param string $type Categoría de la evidencia (image, video, etc.).
     * @since 2026/02/03
     * @return bool True si la extensión es válida para el tipo indicado.
     */
    public static function isCorrectExtension(string $fileName, string $type): bool {
        $extension = pathinfo($fileName, PATHINFO_EXTENSION);

        return (isset(Configurations::FORMATS_EVIDENCE[$type]) && in_array(strtolower($extension), Configurations::FORMATS_EVIDENCE[$type]));
    }

    /**
     * Verifica que el peso del archivo se encuentre dentro de los límites definidos en la configuración del sistema.
     * @version 1.0
     * @param int $size Tamaño del archivo en bytes.
     * @since 2026/02/03
     * @return bool True si el tamaño es mayor a cero y menor o igual al máximo permitido.
     */
    public static function isValidSize(int $size): bool {
        return ($size > 0 && $size <= Configurations::MAX_FILE_SIZE);
    }

    /**
     * Comprueba que las dimensiones de una imagen cumplan con los requisitos mínimos de resolución.
     * @version 1.0
     * @param string $tmpPath Ruta temporal del archivo en el servidor.
     * @since 2026/02/03
     * @return bool True si la resolución es igual o superior al mínimo configurado.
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
     * Realiza un análisis profundo del archivo para verificar que su tipo MIME real coincida con el declarado.
     * @version 1.0
     * @param string $tmpPath Ruta temporal del archivo.
     * @param string $typeMIME Tipo MIME esperado.
     * @since 2026/02/03
     * @return bool True si el contenido real del archivo es coherente con su tipo MIME.
     */
    public static function isValidMimeType(string $tmpPath, string $typeMIME): bool {

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($tmpPath);

        return str_contains($mime, $typeMIME) !== false;
    }
}