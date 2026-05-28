const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const enviarRecordatorioCita = async ({ paciente, email, fecha, hora, tipo_terapia }) => {
  const fechaFormateada = new Date(fecha).toLocaleDateString('es-BO', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: `Recordatorio de cita - Neurodiverso`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #2d6a4f; padding: 24px; text-align: center;">
          <h1 style="color: white; margin: 0;">Neurodiverso</h1>
          <p style="color: #a8d5b5; margin: 4px 0;">Centro de Terapia Ocupacional</p>
        </div>
        <div style="padding: 32px; background: #fff;">
          <h2 style="color: #1a1a2e;">Hola, ${paciente}</h2>
          <p style="color: #555;">Te recordamos que tienes una cita programada:</p>
          <div style="background: #f0f7f4; border-left: 4px solid #2d6a4f; padding: 16px; margin: 24px 0; border-radius: 4px;">
            <p style="margin: 4px 0;"><strong>Fecha:</strong> ${fechaFormateada}</p>
            <p style="margin: 4px 0;"><strong>Hora:</strong> ${hora}</p>
            <p style="margin: 4px 0;"><strong>Terapia:</strong> ${tipo_terapia}</p>
          </div>
          <p style="color: #555;">Si necesitas cancelar o reprogramar, contáctanos con anticipación.</p>
          <p style="color: #888; font-size: 13px; margin-top: 32px;">Neurodiverso · Centro de Terapia Ocupacional</p>
        </div>
      </div>
    `
  });
};

module.exports = { enviarRecordatorioCita };