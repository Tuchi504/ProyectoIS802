<?php 
require_once __DIR__."../../../../../classes/...";
 
header("Content-Type:application/json");
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    $data = array(
        $value1 => "",
        $value2 => "",
        $value3 => "",
    );
    return $data;
}