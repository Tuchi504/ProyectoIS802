
DELIMITER $$
USE `db_auth`$$
CREATE PROCEDURE `SP_GET_ROLES`()
BEGIN
    
    SELECT 
        ID_ROLE, 
        NAME 
    FROM db_auth.ROLE;
END$$

DELIMITER ;
