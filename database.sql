-- =====================================================
-- SCRIPT SQL PARA CRIAR O BANCO DE DADOS NO SUPABASE
-- =====================================================
-- Cole este código no SQL Editor do Supabase e clique em "Run"

-- Tabela de usuários (professores e admin)
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'professor' CHECK (role IN ('admin', 'professor'))
);

-- Tabela de alunos
CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  phone TEXT,
  professor_id UUID REFERENCES users(id) ON DELETE SET NULL,
  is_group BOOLEAN DEFAULT FALSE
);

-- Tabela de aulas
CREATE TABLE IF NOT EXISTS classes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  student_name TEXT NOT NULL,
  professor_id UUID REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  time TIME NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'present', 'absent', 'cancelled'))
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_classes_date ON classes(date);
CREATE INDEX IF NOT EXISTS idx_classes_professor ON classes(professor_id);
CREATE INDEX IF NOT EXISTS idx_students_professor ON students(professor_id);

-- =====================================================
-- DADOS INICIAIS (Admin e professores de exemplo)
-- =====================================================

-- Inserir usuário Admin
INSERT INTO users (name, email, password, role) VALUES
  ('Administrador', 'admin@escola.com', '123', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Inserir professores de exemplo
INSERT INTO users (name, email, password, role) VALUES
  ('Maria Eduarda', 'maria@escola.com', '123', 'professor'),
  ('João Pedro', 'joao@escola.com', '123', 'professor')
ON CONFLICT (email) DO NOTHING;

-- =====================================================
-- PERMISSÕES (Row Level Security)
-- =====================================================

-- Habilitar RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;

-- Política para permitir leitura pública (para login)
CREATE POLICY "Allow public read on users" ON users
  FOR SELECT USING (true);

-- Política para permitir todas operações em classes
CREATE POLICY "Allow all on classes" ON classes
  FOR ALL USING (true);

-- Política para permitir todas operações em students
CREATE POLICY "Allow all on students" ON students
  FOR ALL USING (true);

-- =====================================================
-- PRONTO! Suas tabelas foram criadas com sucesso!
-- =====================================================
