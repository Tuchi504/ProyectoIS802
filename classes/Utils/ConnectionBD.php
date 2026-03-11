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

    private $con;

    /**
     * Inicializa el objeto de conexión .
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/05
     */
    public function __construct() {
        $this->con = mysqli_init();
    }

    /**
     * Establece y retorna una conexión activa a la base de datos 
     * @author agblandin@unah.hn
     * @version 1.3
     * @since 2026/03/05
     * @return mysqli Objeto de conexión configurado con soporte SSL y charset utf8mb4.
     */
    public function getConnection() : mysqli {
       
        try {
            $data = EnviromentReader::read(__DIR__ . "/../../.env");

            $host = trim($data['DB_HOST']);
            $port = (int)trim($data['DB_PORT']);
            $db   = trim($data['DB_NAME']);
            $user = trim($data['DB_USER']);
            $pass = trim($data['DB_PASSWORD']);
            //$ca   = trim($data['DB_SSL_CA']); 

            //mysqli_ssl_set($this->connection, NULL, NULL, $ca, NULL, NULL);

            $connected = mysqli_real_connect($this->con, $host, $user, $pass, $db, $port, NULL, MYSQLI_CLIENT_SSL);

            mysqli_set_charset($this->con, "utf8mb4");

        } catch (Throwable $e) {
        
        }

        return $this->con;
    }

    /**
     * Cierra la conexión activa con la base de datos si esta existe.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/02
     */
    public function closeConnection() {
        if ($this->con) {
            mysqli_close($this->con);
            $this->con = null;
        }
    }
}