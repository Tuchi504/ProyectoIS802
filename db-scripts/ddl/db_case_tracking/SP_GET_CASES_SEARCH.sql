CREATE PROCEDURE `SP_GET_CASES_SEARCH`(
    IN p_title VARCHAR(100),
    IN p_id_case INT
)
BEGIN
    SELECT 
        c.ID_CASE,
        c.TITLE,
        c.CREATED_AT,
        u.NAME AS URGENCY_NAME,
        rt.NAME AS RISK_NAME, 
        cs.NAME AS STATE_NAME,
     
        (
            SELECT COUNT(*) 
            FROM db_reporting.REPORT r 
            WHERE r.ID_CASE = c.ID_CASE
        ) AS TOTAL_REPORTS
    FROM db_case_tracking.CASE c
    LEFT JOIN db_case_tracking.URGENCY_LEVEL u ON c.ID_URGENCY_LEVEL = u.ID_URGENCY_LEVEL
    LEFT JOIN db_case_tracking.CASE_STATE cs ON c.ID_CASE_STATE = cs.ID_CASE_STATE
    LEFT JOIN db_reporting.RISK_TYPE rt ON c.ID_RISK_TYPE = rt.ID_RISK_TYPE
    WHERE 
       
        (p_id_case IS NOT NULL AND CAST(c.ID_CASE AS CHAR) LIKE CONCAT('%', p_id_case, '%'))
        OR 
        (p_title IS NOT NULL AND p_title <> '' AND c.TITLE LIKE CONCAT('%', p_title, '%'))
    ORDER BY c.CREATED_AT DESC
    LIMIT 10;
END