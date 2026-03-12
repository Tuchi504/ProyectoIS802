<?php
require_once __DIR__."/../../vendor/aws/aws/aws-autoloader.php";
require_once __DIR__."/../Utils/ValidatorEvidence.php";
require_once __DIR__."/../Utils/EnviromentReader.php";

use Aws\S3\S3Client;
use Aws\S3\Exception\S3Exception;

class S3ConnectionService {
    private $s3Client;
    private $bucketName;
    private $data;
    private $region;
    private $key;
    private $secret;
    private $version;

    public function  __construct(){
        
        try{
        $this->data = EnviromentReader::read();
        $this->bucketName = trim($this->data["BUCKET_NAME"]); 
        $this->region = trim($this->data["REGION"]);
        $this->key = trim($this->data['KEY']);
        $this->secret = trim($this->data['SECRET']);
        $this->version = trim($this->data['VERSION']);

        $this->s3Client = new S3Client([
            'version'     => $this->version,
            'region'      => $this->region,
            'credentials' => [
                'key'    => $this->key,
                'secret' => $this->secret,
            ],
        ]);
    } catch (Throwable $e){
   
    }
    }
    /**
     * Sube un archivo a S3.
     * @author agblandin@unah.hn
     * @param string $tempPath Ruta temporal de PHP
     * @param string $s3Key la ruta con el que se guardará en S3
     * @param string $mimeType Tipo de archivo 
     * @version 1.2
     */
    public function uploadFile($tempPath, $s3Key, $mimeType) : bool {
        try {
            $result = $this->s3Client->putObject([
                'Bucket'      => $this->bucketName,
                'Key'         => $s3Key,
                'SourceFile'  => $tempPath,
                'ContentType' => $mimeType
            ]);
            return true;

        } catch (Throwable $e) {
            
           return false;
    }
    }

      public function deleteEvidence(string $path) : array{
      try{
        $result = $this->s3Client->deleteObject(
           [ "Bucket" => $this->bucketName,
           "Key" => $path
      ]);
       if($result){
        return Response::errorMessage(true,"Evidencia eliminada");
       } 
       return Response::errorMessage(false,"Fallo eliminacion enS3");
      } catch(Throwable $e){
       return Response::errorMessage(false,"Fallo intento de eliminación");
      }
    }
}