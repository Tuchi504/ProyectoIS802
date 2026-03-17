<?php

include_once __DIR__ . "/EnviromentReader.php";

/**
 * Clase encargada de gestionar la conexión con el motor de base de datos MySQL.
 * @author agblandin@unah.hn
 * @version 1.2
 * @since 2026/03/02
 * @date 2026/03/06
 */
class ConnectionBD {
    private $con = null;
    /**
     * Establece y retorna una conexión activa a la base de datos 
     * @author agblandin@unah.hn
     * @version 1.3
     * @since 2026/03/05
     * @return mysqli Objeto de conexión configurado.
     */
    public function getConnection() : mysqli {
       
        try {
            $data = EnviromentReader::read(__DIR__ . "/../../.env");
            $host = trim($data['DB_HOST']);
            $port = (int)trim($data['DB_PORT']);
            $db   = trim($data['DB_NAME']);
            $user = trim($data['DB_USER']);
            $pass = trim($data['DB_PASSWORD']);
             
            $this->con = new mysqli($host,$user,$pass,$db,$port);
            $this->con->set_charset("utf8");
            if($this->con->connect_error){
                throw new Exception("Fallo de conexión: ".$this->con->connect_error);
            }

        } catch (Throwable $e) {
        throw new Exception("Error :".$e->getMessage());
        }

        return $this->con;
    }
}