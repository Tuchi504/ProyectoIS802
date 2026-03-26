
DELIMITER $$
USE `db_reporting`$$
CREATE PROCEDURE `SP_COUNT_REPORTS_FILTERED`(
    IN p_risk_types_list VARCHAR(255),
    IN p_id_state INT,      
    IN p_start_date DATE,  
    IN p_end_date DATE     
)
BEGIN
    SELECT COUNT(DISTINCT r.ID_REPORT) AS TOTAL 
    FROM REPORT r
    LEFT JOIN REPORT_RISK_TYPES rrt ON r.ID_REPORT = rrt.ID_REPORT
    WHERE 
        (p_risk_types_list IS NULL OR p_risk_types_list = '' OR FIND_IN_SET(rrt.ID_RISK_TYPE, p_risk_types_list))
        
        AND (p_id_state IS NULL OR r.ID_STATE_REPORT = p_id_state)
	
        AND (p_start_date IS NULL OR r.CREATED_AT >= p_start_date)
        AND (p_end_date IS NULL OR r.CREATED_AT <= p_end_date);
END$$

DELIMITER ;
