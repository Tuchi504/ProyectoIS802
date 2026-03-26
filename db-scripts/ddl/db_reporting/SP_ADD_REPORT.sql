
DELIMITER $$
USE `db_reporting`$$
/**
 * Se inserta un nuevo reporte y se retorna el ID para la inserción
 * de sus evidencias en la tabla de evidencias.
 *
 * @version 0.1.0
 * @since 2026/03/08
 * @date 2026/03/08
 * @author ariel.teruel@unah.hn, Angel Blandin
 * @param reportUUID - Identificador recibido del backend (no confundir con el ID de la tabla, autoincremental
 * @param description - La descripción opcional del reporte (puede ser NULL)
 * @param reportant - Identifica al agente del reportante
 * @param location - Identifica la ubicación donde se hizo el reporte
 * @param riskType - Identificador del tipo de riesgo
 * @return ID_REPORT - Para la inserción de evidencias, retorna el ID del nuevo reporte
 */
CREATE PROCEDURE `SP_ADD_REPORT`(
    IN p_report_uuid VARCHAR(36), 
    IN p_description VARCHAR(255), 
    IN p_reportant VARCHAR(255), 
    IN p_latitude DECIMAL(10,8), 
    IN p_longitude DECIMAL(11,8),
    IN p_risk_types_list VARCHAR(255),
    IN p_discarded_evidences_list VARCHAR(255) 
)
BEGIN
    DECLARE v_new_id_report INT;
    DECLARE v_report_uuid_bin BINARY(16);
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error al procesar el reporte y la gestión de evidencias';
    END;
    
    SET v_report_uuid_bin = UNHEX(REPLACE(p_report_uuid, '-', ''));
    
    START TRANSACTION;
  
        INSERT INTO db_reporting.REPORT (
            REPORT_UUID, 
            DESCRIPTION, 
            REPORTANT_USER_AGENT, 
            LATITUDE, 
            LONGITUDE,
            ID_STATE_REPORT
        )
        VALUES (v_report_uuid_bin, p_description, p_reportant, p_latitude, p_longitude, 1);
    
        SET v_new_id_report = LAST_INSERT_ID();
    
        INSERT INTO db_reporting.REPORT_RISK_TYPES (ID_REPORT, ID_RISK_TYPE)
        SELECT v_new_id_report, CAST(val AS UNSIGNED)
        FROM JSON_TABLE(
            CONCAT('[', p_risk_types_list, ']'),
            '$[*]' COLUMNS(val INT PATH '$')
        ) AS jt;

        UPDATE db_reporting.EVIDENCE_REPORT AS ER
        INNER JOIN db_reporting.TEMP_EVIDENCE AS TE ON ER.ID_REPORT_EVIDENCE = TE.ID_REPORT_EVIDENCE
        SET ER.ID_REPORT = v_new_id_report,
            ER.ID_EVIDENCE_STATE = 2 
        WHERE TE.REPORT_UUID = v_report_uuid_bin;

        IF p_discarded_evidences_list IS NOT NULL AND p_discarded_evidences_list <> '' THEN
            UPDATE db_reporting.EVIDENCE_REPORT 
            SET ID_EVIDENCE_STATE = 5
            WHERE ID_REPORT_EVIDENCE IN (
                SELECT CAST(val AS UNSIGNED)
                FROM JSON_TABLE(
                    CONCAT('[', p_discarded_evidences_list, ']'),
                    '$[*]' COLUMNS(val INT PATH '$')
                ) AS jt_disc
            );
        END IF;
        
        DELETE FROM db_reporting.TEMP_EVIDENCE 
        WHERE REPORT_UUID = v_report_uuid_bin;
        
    COMMIT;

    SELECT v_new_id_report AS id_report;
END$$

DELIMITER ;
