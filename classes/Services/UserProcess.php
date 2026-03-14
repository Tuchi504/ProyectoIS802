<?php
include_once __DIR__."/../Repository/UserRDAO.php";

class UserProcess{

    private $userDao;

    public function __construct() {
        $this->userDao = new  UserRDAO();
    }
    public function getRoles() : array {
        return $this->userDao->getRoles();
    }
}