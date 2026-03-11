<?php
class GenerateNameFile{

    public function generateName(string $name,string $mimeType) : string {
        $type = "images";
        if(str_contains($mimeType, "image")){
            $type = "images";
        }elseif(str_contains($mimeType, "video")){
            $type = "videos";
        }elseif(str_contains($mimeType, "audio")){
            $type = "audios";
        }elseif(str_contains($mimeType, "pdf")){
            $type = "pdfs";
        }
        $extension = pathinfo($name,PATHINFO_EXTENSION);
        $newName = bin2hex(random_bytes(10));
        $date = date('Y/m/d');

        $path = "{$type}/{$date}/{$newName}";
        return $path;
    } 
}