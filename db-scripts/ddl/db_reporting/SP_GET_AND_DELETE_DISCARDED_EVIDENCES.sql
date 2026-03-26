
DELIMITER $$
USE `db_reporting`$$
CREATE PROCEDURE `SP_GET_AND_DELETE_DISCARDED_EVIDENCES`()
BEGIN
   
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Error en la transacción de limpieza de evidencias';
    END;

    START TRANSACTION;

        CREATE TEMPORARY TABLE IF NOT EXISTS tmp_evidences_to_delete AS 
        SELECT FILE_PATH FROM db_reporting.EVIDENCE_REPORT WHERE ID_EVIDENCE_STATE = 5;

        
        SELECT FILE_PATH FROM tmp_evidences_to_delete;

      
        DELETE ER FROM db_reporting.EVIDENCE_REPORT ER
        INNER JOIN tmp_evidences_to_delete T ON ER.FILE_PATH = T.FILE_PATH;

    COMMIT;

END$$

DELIMITER ;
