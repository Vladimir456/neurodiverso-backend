require('dotenv').config();
const app = require('./app');
const { createTables } = require('./config/migrations');
const { iniciarRecordatorios } = require('./services/recordatorioService');

const PORT = process.env.PORT || 3000;

const start = async () => {
  await createTables();
  iniciarRecordatorios();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📋 Ambiente: ${process.env.NODE_ENV}`);
  });
};

start();