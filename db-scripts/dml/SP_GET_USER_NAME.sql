
DELIMITER $$
USE `db_auth`$$
-- Se recuperan el ID del usuario, el ID de su estado,
-- y su nombre completo

CREATE PROCEDURE `SP_GET_USER_NAME` (idUser INT)

BEGIN
	
    SELECT ID AS USER_ID,
		   ID_USER_STATE AS STATE_ID,
				CONCAT(FIRST_NAME, ' ', 
				MIDDLE_NAME, ' ', 
				LAST_NAME, ' ', 
				SECOND_LAST_NAME) AS FULL_NAME
    
    FROM db_auth.USER u
    WHERE u.USER_ID = idUser;
    
END$$

DELIMITER ;
