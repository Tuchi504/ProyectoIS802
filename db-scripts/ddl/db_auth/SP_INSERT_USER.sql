
DELIMITER $$
USE `db_auth`$$
CREATE PROCEDURE `SP_INSERT_USER`(
    IN p_first_name VARCHAR(50),
    IN p_middle_name VARCHAR(50),
    IN p_last_name VARCHAR(50),
    IN p_second_last_name VARCHAR(50),
    IN p_email VARCHAR(368),
    IN p_password VARCHAR(256),
    IN p_roles_ids TEXT,           
    IN p_seed_email VARCHAR(255), 
    IN p_seed_pass VARCHAR(255)   
)
BEGIN
    DECLARE v_user_id INT;
    DECLARE v_current_role_id VARCHAR(10);
    DECLARE encrypt_email VARBINARY(368);
    DECLARE encrypt_pass VARBINARY(256);

    -- Manejo de errores: Si algo falla, deshacer todo
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error al insertar usuario o roles';
    END;

    START TRANSACTION;

        -- 1. Encriptación
        SET encrypt_email = AES_ENCRYPT(p_email, UNHEX(p_seed_email));
        SET encrypt_pass = AES_ENCRYPT(p_password, UNHEX(p_seed_pass));

        -- 2. Insertar en tabla USER (Estado 1 por defecto o según tu lógica)
        INSERT INTO db_auth.USER (
            FIRST_NAME, 
            MIDDLE_NAME, 
            LAST_NAME, 
            SECOND_LAST_NAME, 
            EMAIL, 
            PASSWORD, 
            ID_USER_STATE
        ) 
        VALUES (
            p_first_name, 
            p_middle_name, 
            p_last_name, 
            p_second_last_name, 
            encrypt_email,
            encrypt_pass,
            1 
        );

        SET v_user_id = LAST_INSERT_ID();

        WHILE (LOCATE(',', p_roles_ids) > 0) DO
            SET v_current_role_id = TRIM(SUBSTRING_INDEX(p_roles_ids, ',', 1));
            
            INSERT INTO db_auth.USER_ROLE (ID_USER, ID_ROLE) 
            VALUES (v_user_id, CAST(v_current_role_id AS UNSIGNED));
            
            SET p_roles_ids = SUBSTRING(p_roles_ids, LOCATE(',', p_roles_ids) + 1);
        END WHILE;

        IF TRIM(p_roles_ids) <> '' THEN
            INSERT INTO db_auth.USER_ROLE (ID_USER, ID_ROLE) 
            VALUES (v_user_id, CAST(TRIM(p_roles_ids) AS UNSIGNED));
        END IF;

    COMMIT;
    SELECT v_user_id AS ID_USER;

END$$

DELIMITER ;
