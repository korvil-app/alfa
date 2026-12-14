-- Loop KORVIL: registro das etapas
CREATE TABLE IF NOT EXISTS loop_korvil(etapa TEXT, quando TEXT);
INSERT INTO loop_korvil VALUES ("K-A.I/Kai captura/testa prompts e ideias", datetime('now'));
INSERT INTO loop_korvil VALUES ("cada IA cria prompts/funções/criações pelo seu prompt master", datetime('now'));
INSERT INTO loop_korvil VALUES ("K-B.D comandos/códigos multilinguagem + K-O.D", datetime('now'));
INSERT INTO loop_korvil VALUES ("S.O.K. controla", datetime('now'));
INSERT INTO loop_korvil VALUES ("Forja cria/monta", datetime('now'));
INSERT INTO loop_korvil VALUES ("Ômega executa/finaliza", datetime('now'));
INSERT INTO loop_korvil VALUES ("volta Alfa+Estruturário, Prompt Master Universal atualizado", datetime('now'));
INSERT INTO loop_korvil VALUES ("clientes só com seleção do dono no Ômega", datetime('now'));
SELECT * FROM loop_korvil;
