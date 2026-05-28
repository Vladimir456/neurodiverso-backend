const cron = require('node-cron');
const { query } = require('../config/database');
const { enviarRecordatorioCita } = require('./emailService');

const iniciarRecordatorios = () => {
  cron.schedule('0 8 * * *', async () => {
    console.log('⏰ Ejecutando recordatorios de citas...');
    try {
      const manana = new Date();
      manana.setDate(manana.getDate() + 1);
      const fechaManana = manana.toISOString().split('T')[0];

      const citas = await query(
        `SELECT c.id, c.hora, c.tipo_terapia,
                p.nombre || ' ' || p.apellido AS paciente,
                p.email
         FROM citas c
         JOIN pacientes p ON c.paciente_id = p.id
         WHERE c.fecha = $1
           AND c.estado = 'confirmada'
           AND c.recordatorio_enviado = false
           AND p.email IS NOT NULL`,
        [fechaManana]
      );

      console.log(`📋 Citas para mañana: ${citas.rows.length}`);

      for (const cita of citas.rows) {
        try {
          await enviarRecordatorioCita({
            paciente: cita.paciente,
            email: cita.email,
            fecha: fechaManana,
            hora: cita.hora,
            tipo_terapia: cita.tipo_terapia
          });

          await query(
            `UPDATE citas SET recordatorio_enviado = true WHERE id = $1`,
            [cita.id]
          );

          console.log(`✅ Recordatorio enviado a ${cita.paciente}`);
        } catch (err) {
          console.error(`❌ Error enviando a ${cita.paciente}:`, err.message);
        }
      }
    } catch (error) {
      console.error('❌ Error en recordatorios:', error.message);
    }
  });

  console.log('⏰ Servicio de recordatorios iniciado (todos los días a las 8:00 AM)');
};

module.exports = { iniciarRecordatorios };