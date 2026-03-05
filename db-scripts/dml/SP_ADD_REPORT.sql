
DELIMITER $$
USE `db_auth`$$
-- Toda esta información es recibida del backend; 
-- el ID es autoincremental y generado por el DBMS

CREATE PROCEDURE `SP_ADD_REPORT` 	(p_token BINARY(16), 
									p_path VARCHAR(255), 
									p_file VARCHAR(255), 
									p_type VARCHAR(50))
                                        
BEGIN
	
    INSERT INTO DB_REPORTING.TEMP_EVIDENCE
			(TOKEN, FILE_PATH, FILE_NAME, MIME_TYPE)
		VALUES 
			(p_token, 
            p_path, 
            p_file, 
            p_type
            );
            
END$$

DELIMITER ;

