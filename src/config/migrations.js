const { query } = require('./database');

const createTables = async () => {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        apellido VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        rol VARCHAR(20) DEFAULT 'terapeuta',
        activo BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Tabla usuarios creada');

    await query(`
      CREATE TABLE IF NOT EXISTS pacientes (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        apellido VARCHAR(100) NOT NULL,
        fecha_nacimiento DATE NOT NULL,
        genero VARCHAR(20),
        telefono VARCHAR(20),
        email VARCHAR(150),
        direccion TEXT,
        diagnostico TEXT,
        observaciones TEXT,
        activo BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Tabla pacientes creada');

    await query(`
      CREATE TABLE IF NOT EXISTS citas (
        id SERIAL PRIMARY KEY,
        paciente_id INTEGER REFERENCES pacientes(id),
        usuario_id INTEGER REFERENCES usuarios(id),
        fecha DATE NOT NULL,
        hora TIME NOT NULL,
        duracion INTEGER DEFAULT 60,
        tipo_terapia VARCHAR(100),
        estado VARCHAR(20) DEFAULT 'pendiente',
        notas TEXT,
        recordatorio_enviado BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Tabla citas creada');

    await query(`
      CREATE TABLE IF NOT EXISTS historiales (
        id SERIAL PRIMARY KEY,
        paciente_id INTEGER REFERENCES pacientes(id),
        usuario_id INTEGER REFERENCES usuarios(id),
        fecha DATE NOT NULL,
        descripcion TEXT NOT NULL,
        objetivos TEXT,
        logros TEXT,
        proximos_pasos TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Tabla historiales creada');

    console.log('🎉 Todas las tablas creadas correctamente');
  } catch (error) {
    console.error('❌ Error creando tablas:', error.message);
  }
};

module.exports = { createTables };