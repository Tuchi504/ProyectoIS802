<?php
include_once __DIR__."/../Utils/Validator.php";
include_once __DIR__."/../Models/User.php";
include_once __DIR__."/../Repository/UserDAO.php";

/**
 * Clase de servicio encargada de la lógica de negocio para la autenticación de usuarios.
 * Gestiona la validación de datos, la verificación contra el repositorio y la creación de sesiones.
 * @author agblandin@unah.hn
 * @version 3.0
 * @since 2026/02/28
 * @date 2026/03/01
 */
class Auth {

    private $validator;
    private $userDAO;

    /**
     * Constructor que inicializa las dependencias necesarias para la validación y el acceso a datos.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     */
    public function __construct(){
       $this->validator = new Validator();
       $this->userDAO = new UserDAO();
    }
    
    /**
     * verifica el formato del correo y limipia los valores de iniciio de sesión antes de proceder con la autenticación.
     * @author agblandin@unah.hn
     * @version 2.0
     * @since 2026/02/01
     * @param string $email Correo electrónico proporcionado por el usuario.
     * @param string $password Contraseña proporcionada por el usuario.
     * @return array Respuesta con el estado del proceso o mensajes de error.
     */
    public function proccess(string $email,string $password) : array {
        
        if (!empty($email) && !empty($password)) {

            $email = $this->validator->clearHtml($email);
            $password = $this->validator->clearHtml($password);
            
            if ($this->validator->isEmail($email)) {
                
                return $this->authUser($email,$password);
                
            } else {
                
                return ["message"=>"Formato de correo inválido!"];
            }

        } else {
            
            return ["message"=>"Llene todos los campos!"];
        }
    }

    /**
     * Método interno para validar la existencia del usuario.
     * @author agblandin@unah.hn
     * @version 2.0
     * @since 2026/02/28
     * @param string $email Email ya validado.
     * @param string $password Contraseña del usuario.
     * @return array Resultado de la validación y estado de la cuenta.
     */
    private function authUser(string $email, string $password) : array {

        $user = new User($email,$password);
        $result = $this->userDAO->validateUser($user);

        if($result["status"]){
            return $this->createSesion($user,$result);
        }else{
            return ["message"=>"Datos invalidos"];
        }
    }

    /**
     * Finaliza el proceso de autenticación iniciando la sesión global de PHP y 
     * almacenando la información de identidad y permisos del usuario.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     * @param User $user Objeto modelo que contiene los datos del usuario.
     * @param array $result Datos adicionales obtenidos del repositorio (permisos, estado).
     * @return array Mensaje confirmando el éxito de la operación.
     */
    public function createSesion(User $user,array $result) : array {
        session_start();
        $_SESSION["user"] = $user->getEmail();
        $_SESSION["auth"] = $result["status"];
        $_SESSION["permissions"] = $result["permissions"];
        
        return ["message"=>"Bienvenido"];
    }
}