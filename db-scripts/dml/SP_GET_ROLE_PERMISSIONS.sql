
DELIMITER $$
USE `db_auth`$$
-- Recibe un ID de rol y consigue los permisos

CREATE PROCEDURE `SP_GET_ROLE_PERMISSIONS` (idRole INT)

BEGIN
	
    SELECT p.ID_PERMISSION, p.NAME
    FROM 
		(db_auth.ROLE_PERMISSION rp) NATURAL JOIN (db_auth.PERMISSION p)
	WHERE rp.ID_ROLE = idRole;
    
END$$

DELIMITER ;
