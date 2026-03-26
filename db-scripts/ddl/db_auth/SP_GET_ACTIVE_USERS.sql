
DELIMITER $$
USE `db_auth`$$
CREATE PROCEDURE `SP_GET_ACTIVE_USERS`(
    IN p_seed_email VARCHAR(255) 
)
BEGIN
    SELECT 
        u.ID_USER AS id,
        u.FIRST_NAME AS first_name,
        u.MIDDLE_NAME AS middle_name,
        u.LAST_NAME AS last_name,
        u.SECOND_LAST_NAME AS second_last,
        CAST(AES_DECRYPT(u.EMAIL, UNHEX(p_seed_email)) AS CHAR) AS email, 
        us.NAME AS state,
        (SELECT GROUP_CONCAT(r.NAME SEPARATOR ', ') 
         FROM db_auth.USER_ROLE ur
         JOIN db_auth.ROLE r ON ur.ID_ROLE = r.ID_ROLE
         WHERE ur.ID_USER = u.ID_USER) AS roles
    FROM db_auth.USER u
    INNER JOIN db_auth.USER_STATE us ON u.ID_USER_STATE = us.ID_USER_STATE
    WHERE us.NAME = 'Activo' 
    ORDER BY u.FIRST_NAME ASC;
END$$

DELIMITER ;
