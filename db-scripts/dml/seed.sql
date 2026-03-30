-- SCRIPT DE INSERTS INICIALES (seed.sql)
-- schema db_auth
use db_auth;
-- tabla state_user
INSERT INTO db_auth.USER_STATE (NAME) VALUES ('Activo');
INSERT INTO db_auth.USER_STATE (NAME) VALUES ('Desactivo');
INSERT INTO db_auth.USER_STATE (NAME) VALUES ('Despedido');
-- tabla role
INSERT INTO db_auth.ROLE (NAME) VALUES ('Administrador de usuarios y roles');
INSERT INTO db_auth.ROLE (NAME) VALUES ('Revisor de reportes anónimos');
INSERT INTO db_auth.ROLE (NAME) VALUES ('Analista de casos');
INSERT INTO db_auth.ROLE (NAME) VALUES ('Analista de estadísticas');
INSERT INTO db_auth.ROLE (NAME) VALUES ('Auditor del sistema');
-- tabla permission
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Registrar usuarios');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Ver usuarios');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Editar usuarios');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Desactivar usuarios');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Ver reportes');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Descartar reportes');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Descartar evidencias');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Registrar casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Registrar reincidencias de casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Anexar reportes a casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Ver casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Comentar casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Registrar soluciones de casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Ver estadísticas de casos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Generar reportes estadísticos');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Exportar gráficos en imagen');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Ver logs del sistema');
INSERT INTO db_auth.PERMISSION (NAME) VALUES ('Eliminar datos históricos');
-- tabla role_permission
INSERT INTO db_auth.ROLE_PERMISSION VALUES (1,1);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (1,2);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (1,3);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (1,4);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,5);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,6);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,7);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,8);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,9);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,10);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (2,11);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (3,11);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (3,12);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (3,13);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (4,14);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (4,15);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (4,16);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (5,17);
INSERT INTO db_auth.ROLE_PERMISSION VALUES (5,18);
-- tabla commission_positions
INSERT INTO db_auth.COMMISSION_POSITIONS (NAME) VALUES ('Presidente Patronal');
INSERT INTO db_auth.COMMISSION_POSITIONS (NAME) VALUES ('Presidente Sindical');
INSERT INTO db_auth.COMMISSION_POSITIONS (NAME) VALUES ('Secretario Patronal');
INSERT INTO db_auth.COMMISSION_POSITIONS (NAME) VALUES ('Secretario Sindical');
INSERT INTO db_auth.COMMISSION_POSITIONS (NAME) VALUES ('Vocal Patronal');
INSERT INTO db_auth.COMMISSION_POSITIONS (NAME) VALUES ('Vocal Sindical');
-- tabla member_type
INSERT INTO db_auth.MEMBER_TYPE (NAME) VALUES ('Propietario');
INSERT INTO db_auth.MEMBER_TYPE (NAME) VALUES ('Suplente');
-- schema db_reporting
USE db_reporting;
-- tabla report_state
INSERT INTO db_reporting.REPORT_STATE (NAME) VALUES ('Nuevo');
INSERT INTO db_reporting.REPORT_STATE (NAME) VALUES ('Pendiente');
INSERT INTO db_reporting.REPORT_STATE (NAME) VALUES ('Descartado');
INSERT INTO db_reporting.REPORT_STATE (NAME) VALUES ('Anexado a caso');
-- tabla risk_type
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Mecánico');
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Por incendio');
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Químico');
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Locativo');
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Por ruido');
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Por iluminación');
INSERT INTO db_reporting.RISK_TYPE (NAME) VALUES ('Ergonómico');
-- tabla evidence_state
INSERT INTO db_reporting.EVIDENCE_STATE (NAME) VALUES ('En espera');
INSERT INTO db_reporting.EVIDENCE_STATE (NAME) VALUES ('Válida');
INSERT INTO db_reporting.EVIDENCE_STATE (NAME) VALUES ('Descartada');
INSERT INTO db_reporting.EVIDENCE_STATE (NAME) VALUES ('Descartada por reportante');
-- schema db_case_tracking
USE db_case_tracking;
-- tabla urgency_level
INSERT INTO db_case_tracking.URGENCY_LEVEL (NAME) VALUES ('Alto');
INSERT INTO db_case_tracking.URGENCY_LEVEL (NAME) VALUES ('Medio');
INSERT INTO db_case_tracking.URGENCY_LEVEL (NAME) VALUES ('Bajo');
-- tabla case_state
INSERT INTO db_case_tracking.CASE_STATE (NAME) VALUES ('Nuevo');
INSERT INTO db_case_tracking.CASE_STATE (NAME) VALUES ('Abierto');
INSERT INTO db_case_tracking.CASE_STATE (NAME) VALUES ('En proceso');
INSERT INTO db_case_tracking.CASE_STATE (NAME) VALUES ('Solucionado');
INSERT INTO db_case_tracking.CASE_STATE (NAME) VALUES ('Anulado');
-- tabla type_relation
INSERT INTO db_case_tracking.TYPE_RELATION (NAME) VALUES ('Reincidencia');
INSERT INTO db_case_tracking.TYPE_RELATION (NAME) VALUES ('Consecuencia');
