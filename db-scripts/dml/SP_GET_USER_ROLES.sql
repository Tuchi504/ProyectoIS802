
DELIMITER $$
USE `db_auth`$$
-- El procedimiento recibe el ID del usuario
-- y retorna sus roles con sus nombres.

CREATE PROCEDURE `SP_GET_USER_ROLES` (idUser INT)

BEGIN

	SELECT ur.ID_ROLE, r.NAME
    FROM 
		(db_auth.USER_ROLE ur) NATURAL JOIN (db_auth.ROLE r)
	WHERE ur.USER_ID = idUser;

END$$

DELIMITER ;
