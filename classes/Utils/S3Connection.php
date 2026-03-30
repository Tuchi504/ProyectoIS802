<?php
require_once __DIR__."/../../vendor/aws/aws/aws-autoloader.php";
require_once __DIR__."/../Utils/ValidatorEvidence.php";
require_once __DIR__."/../Utils/EnviromentReader.php";

use Aws\S3\S3Client;
use Aws\S3\Exception\S3Exception;

/**
 * Servicio encargado de la gestión de archivos y conexión con Amazon S3.
 * @version 1.5
 * @since 2026/03/01
 * @date 2026/03/14
 */
class S3ConnectionService {
    private $s3Client;
    private $bucketName;
    private $data;
    private $region;
    private $key;
    private $secret;
    private $version;

    /**
     * Constructor que inicializa las credenciales y el cliente de S3 desde el entorno.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/14
     */
    public function __construct(){
        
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
          throw new Exception("Error ".$e->getMessage());
        }
    }

    /**
     * Sube un archivo físico al bucket configurado en S3.
     * @author agblandin@unah.hn
     * @version 1.2
     * @since 2026/03/01
     * @param string $tempPath Ruta temporal del archivo en el servidor PHP.
     * @param string $s3Key Ruta de destino y nombre del archivo en S3.
     * @param string $mimeType Tipo de contenido (MIME) del archivo.
     * @return bool True si la subida fue exitosa, False en caso contrario.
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

    /**
     * Elimina de forma permanente un objeto del bucket de S3.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     * @param string $pathw La ruta  del archivo en el bucket.
     * @return array Arreglo con el estado,mensaje y detalles de la operación.
     */
    public function deleteEvidence(array $paths) : array{
        $errors = [];
        foreach($paths as $path){
            try {
                $this->s3Client->deleteObject([ 
                    "Bucket" => $this->bucketName,
                    "Key"    => $path
                ]);
            } catch(Throwable $e) {
                $errors[] = "Fallo al eliminar evidencia con ruta  {$path}: ".$e->getMessage();
            }
        }
        return [
            "status" => true, 
            "message" => "Se borraron las evidencias",
            "details" => $errors
        ];
    }

    public function getEvidence(string $path, string $expiration = '+15 minutes') : array {
        try {
            $command = $this->s3Client->getCommand('GetObject', [
                'Bucket' => $this->bucketName,
                'Key'    => $path
            ]);

            if(str_contains($path,"pdf")){
                $command['ResponseContentType'] = 'application/pdf';
                $command['ResponseContentDisposition'] = 'inline' ;
            }

            $request = $this->s3Client->createPresignedRequest($command, $expiration);
            $signedUrl = (string) $request->getUri();

            return ["status" => true,"url"=>$signedUrl];

        } catch (S3Exception $e) {
            return Response::errorMessage(false, "Error de S3: ".$e->getAwsErrorMessage());
        } catch (Throwable $e) {
            return Response::errorMessage(false, "Error al generar acceso: ".$e->getMessage());
        }
    }

    public function loadEvidence(string $path) {

        try {
            
            while (ob_get_level() > 0) ob_end_clean();

            $rangeHeader = $_SERVER['HTTP_RANGE'] ?? null;
            $params = [
                'Bucket' => $this->bucketName,
                'Key'    => $path
            ];
            
            if(str_contains($path,"pdf")){
                $params['ResponseContentType'] = 'application/pdf';
                $params['ResponseContentDisposition'] = 'inline' ;
            }
            $isPDF = str_contains($path,"document");
            if ($rangeHeader && !$isPDF) {
                $params['Range'] = $rangeHeader;
            }

            $result = $this->s3Client->getObject($params);

            $size = $result['ContentLength'];
            $type = $result['ContentType'];
            $body = $result['Body'];

            if ( str_contains($path, ".docx")) {
                $fileName = basename($path);
                header("Content-Disposition: attachment; filename=\"$fileName\"");
            } else {
                header("Content-Disposition: inline");
            }
            
            if ($rangeHeader) {
                header('HTTP/1.1 206 Partial Content');
                header("Content-Range: ".$result['ContentRange']);
            } else {
                header('HTTP/1.1 200 OK');
            }

            header("Content-Type: ".$type);
            header("Content-Length: ".$size);
            header("Accept-Ranges: bytes");
            
            header("X-Accel-Buffering: no"); 
            header("Content-Encoding: none"); 
            header("Connection: close");

            $evidence = $body->detach(); 
            if (is_resource($evidence)) {
                fpassthru($evidence); 
                fclose($evidence);
            }
            exit;

        } catch (Throwable $e) {
                header("HTTP/1.1 500 Internal Server Error");
                echo($e->getMessage());

            exit();
        }
    }
}