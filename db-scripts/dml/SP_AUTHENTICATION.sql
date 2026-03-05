
DELIMITER $$
USE `db_auth`$$
-- Después de encriptar (PENDIENTE),
-- se consultan las instancias del correo y contraseña juntos.
-- Si el resultado está vacío, se considera que la autenticación falló.
-- Si no es vacío, se retorna el ID del usuario.

CREATE PROCEDURE `SP_AUTHENTICATION` (email VARCHAR(320), pass VARCHAR(255))
                            
BEGIN
	
    -- Aquí encripta los datos de entrada
    SET @encrypt_email = '';
    SET @encrypt_pass = '';
    
    SELECT u.ID_USER
	FROM db_auth.USER u
	WHERE u.EMAIL = @encrypt_email AND 
		  u.PASSWORD = @encrypt_pass;
    
END;$$

DELIMITER ;
