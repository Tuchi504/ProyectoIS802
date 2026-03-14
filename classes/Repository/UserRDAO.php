<?php

include_once __DIR__."/../Utils/ConnectionBD.php";
include_once __DIR__."/../Utils/Response.php";

class UserRDAO {
    private $con;

    public function __construct() {
        $this->con = new ConnectionBD();
    }

   
    public function getRoles() : array {
        $roles = []; 
        $sp = "CALL db_auth.SP_GET_ROLES()";

        try {
            $connection = $this->con->getConnection();
            $result = $connection->execute_query($sp)->getIterator();

            foreach ($result as $row) {
                $roles[] = [
                    "id"   => $row['ID_ROLE'],
                    "name" => $row['NAME']
                ];
            }

        } catch (Throwable $e) {
            return Response::errorMessage(false,"Error ".$e->getMessage());
        }

        return $roles;
    }
}