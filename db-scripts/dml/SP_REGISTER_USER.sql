
DELIMITER $$
USE `db_auth`$$
-- HACE FALTA ENCRIPTAR
-- Se reciben todos los datos del front-end, a excepción del ID,
-- autoincremental en la base

CREATE PROCEDURE `SP_REGISTER_USER` (email VARCHAR(355),
									pass VARCHAR(255),
                                    firstName NVARCHAR(50), 
									middleName NVARCHAR(50), 
									lastName NVARCHAR(50), 
                                    secondLastName NVARCHAR(50),
                                    idUserState INT)

BEGIN
	
    -- Aquí encripta los datos de entrada
    SET @encrypt_email = '';
    SET @encrypt_pass = '';
    
    INSERT INTO USER (EMAIL, PASSWORD,
					FIRST_NAME, MIDDLE_NAME,
					LAST_NAME, SECOND_LAST_NAME,
                    ID_USER_STATE)
	VALUES (@encrypt_email, @encrypt_pass, 
			firstName, middleName, lastName, secondLastName,
            idUserState);
    
END$$

DELIMITER ;
