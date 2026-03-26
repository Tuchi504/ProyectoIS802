
DELIMITER $$
USE `db_reporting`$$
CREATE DEFINER=`admin`@`%` PROCEDURE `SP_GET_REPORTS_FILTERED`(
    IN p_limit INT,
    IN p_offset INT,
    IN p_id_risk_type TEXT,  
    IN p_id_state INT,
    IN p_start_date DATE,
    IN p_end_date DATE
)
BEGIN

    WITH FilteredReports AS (
        SELECT DISTINCT r_sub.ID_REPORT
        FROM REPORT r_sub
        INNER JOIN EVIDENCE_REPORT e_sub 
            ON r_sub.ID_REPORT = e_sub.ID_REPORT
        LEFT JOIN REPORT_RISK_TYPES rrt_filter 
            ON r_sub.ID_REPORT = rrt_filter.ID_REPORT
        WHERE
            (
                p_id_risk_type IS NULL
                OR FIND_IN_SET(rrt_filter.ID_RISK_TYPE, p_id_risk_type)
            )
            AND (p_id_state IS NULL OR r_sub.ID_STATE_REPORT = p_id_state)
            AND (
                (p_start_date IS NULL OR DATE(r_sub.CREATED_AT) >= p_start_date)
                AND (p_end_date IS NULL OR DATE(r_sub.CREATED_AT) <= p_end_date)
            )
    ),

    TotalCount AS (
        SELECT COUNT(*) AS TOTAL_FOUND FROM FilteredReports
    )

    SELECT
        r.ID_REPORT,
        r.CREATED_AT,
        s.NAME AS STATE_NAME,

        (
            SELECT GROUP_CONCAT(rt.NAME SEPARATOR ',')
            FROM REPORT_RISK_TYPES rrt
            JOIN RISK_TYPE rt 
                ON rrt.ID_RISK_TYPE = rt.ID_RISK_TYPE
            WHERE rrt.ID_REPORT = r.ID_REPORT
        ) AS RISK_TYPE_NAMES,

        COUNT(e.ID_REPORT_EVIDENCE) AS TOTAL_EVIDENCES,

        (SELECT TOTAL_FOUND FROM TotalCount) AS TOTAL_RECORDS

    FROM REPORT r
    INNER JOIN FilteredReports fr 
        ON r.ID_REPORT = fr.ID_REPORT
    INNER JOIN REPORT_STATE s 
        ON r.ID_STATE_REPORT = s.ID_REPORT_STATE
    INNER JOIN EVIDENCE_REPORT e 
        ON r.ID_REPORT = e.ID_REPORT

    GROUP BY r.ID_REPORT, r.CREATED_AT, s.NAME
    ORDER BY r.CREATED_AT DESC
    LIMIT p_limit OFFSET p_offset;

END$$

DELIMITER ;
