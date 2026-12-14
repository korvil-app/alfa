-- Alfa em SQL — memória e registros do foco: fonte, laboratório e origem de tudo
CREATE TABLE IF NOT EXISTS registros (
  id INTEGER PRIMARY KEY,
  ia TEXT DEFAULT 'Alfa',
  descricao TEXT,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO registros (descricao) VALUES ('primeiro registro do Alfa');
SELECT * FROM registros WHERE ia = 'Alfa';
