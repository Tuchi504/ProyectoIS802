
DELIMITER $$
USE `db_case_tracking`$$
CREATE PROCEDURE `SP_INSERT_CASE`(
    IN p_title VARCHAR(30),
    IN p_description VARCHAR(255),
    IN p_id_urgency_level INT,
    IN p_id_risk_type INT,
    IN p_id_user INT,
    IN p_ids_reports TEXT 
)
BEGIN
    DECLARE v_new_case_id INT;

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE "45000" SET MESSAGE_TEXT = "Error interno: Falló la creación del caso o asociación de reportes.";
    END;

    START TRANSACTION;

        INSERT INTO db_case_tracking.CASE (
            CREATED_AT,
            TITLE, 
            DESCRIPTION, 
            ID_URGENCY_LEVEL, 
            ID_RISK_TYPE, 
            ID_USER,
            ID_CASE_STATE 
        ) 
        VALUES (
            NOW(),
            p_title, 
            p_description, 
            p_id_urgency_level, 
            p_id_risk_type, 
            p_id_user,
            1 -- Asumimos 1 como estado inicial "Nuevo/Abierto"
        );

        SET v_new_case_id = LAST_INSERT_ID();

        IF p_ids_reports IS NOT NULL AND p_ids_reports <> "" THEN
            UPDATE db_reporting.REPORT 
            SET 
                ID_CASE = v_new_case_id,
                ID_STATE_REPORT = 4 
            WHERE ID_REPORT IN (
                SELECT val 
                FROM JSON_TABLE(
                    CONCAT("[", p_ids_reports, "]"),
                    "$[*]" COLUMNS(val INT PATH "$")
                ) AS jt
            );
        END IF;

    COMMIT;
    
    SELECT v_new_case_id AS id_case;

END$$

DELIMITER ;
