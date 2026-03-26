
DELIMITER $$
USE `db_auth`$$
/**
 * Se reciben correo y contraseña del backend y son encriptados.
 * Se retorna una consulta por el ID de esa combinación precisa en la tabla de usuario
 * y el estado de ese usuario;
 * en caso de no existir, se retorna una tabla vacía.
 *
 * @version 0.1.2
 * @since 2026/03/01
 * @date 2026/03/06
 * @author ariel.teruel@unah.hn, Angel Blandin
 * @param email VARCHAR - El correo (único) del usuario
 * @param pass VARCHAR - La contraseña del usuario
 * @return El ID del usuario y su estado
 */
CREATE PROCEDURE `SP_AUTHENTICATION`(
    IN email VARCHAR(355), 
    IN pass VARCHAR(255), 
    IN emailSeed CHAR(32), 
    IN passSeed CHAR(32)
)
BEGIN
    DECLARE encrypt_email VARBINARY(368);
    DECLARE encrypt_pass VARBINARY(256);
    
    SET encrypt_email = AES_ENCRYPT(email, UNHEX(emailSeed));
    SET encrypt_pass = AES_ENCRYPT(pass, UNHEX(passSeed));
    
    SELECT 
        u.ID_USER, 
        u.FIRST_NAME, 
        u.LAST_NAME, 
        us.NAME AS STATE_NAME,      
        r.NAME AS ROLE_NAME,        
        p.NAME AS PERMISSION_NAME   
    FROM db_auth.USER u
    INNER JOIN db_auth.USER_STATE us      ON u.ID_USER_STATE = us.ID_USER_STATE
    INNER JOIN db_auth.USER_ROLE ur       ON u.ID_USER = ur.ID_USER
    INNER JOIN db_auth.ROLE r             ON ur.ID_ROLE = r.ID_ROLE
    INNER JOIN db_auth.ROLE_PERMISSION rp ON r.ID_ROLE = rp.ID_ROLE
    INNER JOIN db_auth.PERMISSION p       ON rp.ID_PERMISSION = p.ID_PERMISSION
    WHERE u.EMAIL = encrypt_email 
      AND u.PASSWORD = encrypt_pass;
END$$

DELIMITER ;
