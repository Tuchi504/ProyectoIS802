<?php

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
     * @param string $name Nombre original del archivo.
     * @param string $mimeType Tipo de contenido del archivo para clasificación.
     * @return string Ruta estructurada para almacenamiento.
     */
    public function generateName(string $name, string $mimeType) : string {
        $type = "images";
        
        if (str_contains($mimeType, "image")) {
            $type = "images";
        } elseif (str_contains($mimeType, "video")) {
            $type = "videos";
        } elseif (str_contains($mimeType, "audio")) {
            $type = "audios";
        } elseif (str_contains($mimeType, "pdf")) {
            $type = "pdfs";
        }

        $extension = pathinfo($name, PATHINFO_EXTENSION);
        $newName = bin2hex(random_bytes(10));
        $date = date('Y/m/d');

        $path = "{$type}/{$date}/{$newName}.{$extension}";
        
        return $path;
    } 
}