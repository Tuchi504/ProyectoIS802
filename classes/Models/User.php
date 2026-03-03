<?php 

/**
 * Clase modelo que representa la entidad Usuario dentro del sistema.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/02/27
 * @date 2026/02/27
 */
class User {
    private string $email;
    private string $password;

    /**
     * Constructor de la clase que inicializa las propiedades del usuario con tipado estricto.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/27
     * @param string $email Correo electrónico del usuario.
     * @param string $password Contraseña (hash o plano según el flujo) del usuario.
     */
    public function __construct(string $email,string $password){
        $this->email = $email;
        $this->password = $password;
    }

    /**
     * Recupera la dirección de correo electrónico almacenada en la instancia.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/27
     * @return string El email del usuario.
     */
    public function getEmail() : string {
        return $this->email;
    }

    /**
     * Recupera la contraseña almacenada en la instancia.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/02/27
     * @return string La contraseña del usuario.
     */
    public function getPassword() : string {
        return $this->password;
    }
}