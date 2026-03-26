
DELIMITER $$
USE `db_auth`$$
/**
 * Recibiendo el ID de un rol, se encuentran sus permisos 
 *
 * @version 0.1.0
 * @since 2026/03/01
 * @date 2026/03/01
 * @author ariel.teruel@unah.hn
 * @param idRole INT - El ID del rol en cuestión
 * @return La tabla con los ID de los permisos y sus nombres
 */
 
CREATE PROCEDURE `SP_GET_ROLE_PERMISSIONS` (idRole INT)

BEGIN
	
    SELECT p.ID_PERMISSION, p.NAME
    FROM 
		(db_auth.ROLE_PERMISSION rp) NATURAL JOIN (db_auth.PERMISSION p)
	WHERE rp.ID_ROLE = idRole;
    
END$$

DELIMITER ;
