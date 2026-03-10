<?php
class Response{

    public static function errorMessage(bool $status,string $message):array{
        return [
            "status"=>$status,
            "message"=>$message
        ];
    }

    public static function errorMethod(){
        return json_encode([
            "status"=>false,
            "message"=>"Método incorrecto"
        ]);
    }

}