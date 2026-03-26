
DELIMITER $$
USE `db_auth`$$
/**
 * Se recupera el nombre completo del usuario.
 * 
 * @version 0.1.1
 * @since 2026/03/01
 * @date 2026/03/04
 * @author ariel.teruel@unah.hn
 * @param idUser INT - El ID del usuario
 * @return El nombre del usuario en partes
 */

CREATE PROCEDURE `SP_GET_USER_NAME` (idUser INT)

BEGIN
	
    SELECT      FIRST_NAME,
				MIDDLE_NAME,
				LAST_NAME,
				SECOND_LAST_NAME
    
    FROM db_auth.USER u
    WHERE u.USER_ID = idUser;
    
END$$

DELIMITER ;
