<?php
include_once __DIR__."/../Config/Configurations.php";
/**
 * Clase utilitaria encargada de la generación de nombres únicos y rutas estructuradas para archivos.
 * Organiza los archivos por tipo de contenido y fecha de creación.
 * @author agblandin@unah.hn
 * @version 1.5
 * @since 2026/03/01
 * @date 2026/03/14
 */
class GenerateNameFile {

    /**
     * Genera una ruta única y aleatoria basada en el tipo MIME y la fecha actual.
     * @version 1.6
     * @param string $name Nombre original del archivo.
     * @param string $mimeType Tipo de contenido del archivo para clasificación.
     * @return string Ruta estructurada para almacenamiento.
     */
    public function generateName(string $name) : string {
        $extension = strtolower(pathinfo($name, PATHINFO_EXTENSION));
        $category = "others"; 
        $formats = Configurations::FORMATS_EVIDENCE;
        foreach ($formats as $cat => $extensions) {
            if (in_array($extension, $extensions)) {
                $category = $cat;
                break;
            }
        }

        $newName = bin2hex(random_bytes(10));
        $date = date('Y/m/d');

        return "{$category}/{$date}/{$newName}.{$extension}";
    }
}