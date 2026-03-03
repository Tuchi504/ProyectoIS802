<?php

include_once __DIR__."/../Models/User.php";

/**
 * Clase encargada del acceso y persistencia de los datos del usuario.
 * @author agblandin@unah.hn
 * @version 1.0
 * @since 2026/02/28
 * @date 2026/03/01
 */
class UserDAO {

    /**
     * Valida la identidad de un usuario comparando sus credenciales con el repositorio de datos.
     * En caso de éxito, retorna los privilegios asociados de lo contrario, devuelve el motivo del fallo.
     * @author agblandin@unah.hn
     * @version 1.0
     * @since 2026/03/01
     * @param User $user Instancia del modelo User que contiene el email y password a verificar.
     * @return array Resultado de la validación, incluyendo estado, identidad y permisos asignados.
     */
    public function validateUser(User $user) : array {
        
        $users = ["email"=>"agblandin@unah.hn","password"=>"1234"];

        if($users["email"] == $user->getEmail() && $users["password"] == $user->getPassword()){

            $result = [
                "status" => true,
                "user" => $user->getEmail(),
                "permissions" => ["view_admin"]
            ];

        } else {

            $result = [
                "status" => false,
                "mensaje" => "Credenciales incorrectas"
            ];
        }
        
        return $result;
    }
}