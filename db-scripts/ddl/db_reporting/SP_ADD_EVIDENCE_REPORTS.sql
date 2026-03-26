
DELIMITER $$
USE `db_reporting`$$
/**
 * Teniendo información que identifica al archivo en sí y al archivo con su reporte,
 * el archivo de evidencia de reporte se inserta en la base de datos.
 * El ID de la evidencia es autoincremental y tiene un estado por defecto. 
 *
 * @version 0.1.1
 * @since 2026/03/01
 * @date 2026/03/04
 * @author ariel.teruel@unah.hn, Angel Blandin
 * @param p_path VARCHAR - La ruta donde se guarda el archivo, especificada por el backend
 * @param p_file VARCHAR - El nombre del archivo guardado
 * @param p_type VARCHAR - El tipo MIME del archivo
 */
CREATE PROCEDURE `SP_ADD_EVIDENCE_REPORT`(
    IN p_path VARCHAR(255), 
    IN p_file VARCHAR(255), 
    IN p_type VARCHAR(50),
    IN p_uuid VARCHAR(36),
    IN p_latitude DECIMAL(10,8), -- Nuevo parámetro
    IN p_longitude DECIMAL(11,8)  -- Nuevo parámetro
)
BEGIN
    DECLARE id_report_to_search INT DEFAULT NULL;
    DECLARE id_evidence INT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error al procesar la evidencia';
    END;
    
    -- Buscamos si ya existe un reporte asociado a este UUID
    SELECT ID_REPORT INTO id_report_to_search
    FROM db_reporting.REPORT
    WHERE REPORT_UUID = UNHEX(REPLACE(p_uuid, '-', '')) 
    LIMIT 1;
    
    START TRANSACTION;
        INSERT INTO db_reporting.EVIDENCE_REPORT (
            FILE_PATH, 
            FILE_NAME, 
            MIME_TYPE, 
            ID_REPORT,
            LATITUDE, 
            LONGITUDE 
        )
        VALUES (
            p_path, 
            p_file, 
            p_type, 
            id_report_to_search,
            p_latitude,
            p_longitude
        );

        SET id_evidence = LAST_INSERT_ID();
        
        IF id_report_to_search IS NULL THEN
            INSERT INTO db_reporting.TEMP_EVIDENCE (
                REPORT_UUID, 
                ID_REPORT_EVIDENCE
            )
            VALUES (
                UNHEX(REPLACE(p_uuid, '-', '')),
                id_evidence
            );
        END IF;

    COMMIT;
    
    SELECT id_evidence AS id_report_evidence;
END$$

DELIMITER ;
