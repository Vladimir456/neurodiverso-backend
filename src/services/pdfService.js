const PDFDocument = require('pdfkit');

const generarInformePaciente = (paciente, historiales, res) => {
  const doc = new PDFDocument({ margin: 50 });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=informe-${paciente.nombre}-${paciente.apellido}.pdf`);
  doc.pipe(res);

  doc.rect(0, 0, doc.page.width, 80).fill('#2d6a4f');
  doc.fillColor('white').fontSize(24).font('Helvetica-Bold')
    .text('Neurodiverso', 50, 20);
  doc.fontSize(11).font('Helvetica')
    .text('Centro de Terapia Ocupacional', 50, 50);

  doc.fillColor('#1a1a2e').fontSize(16).font('Helvetica-Bold')
    .text('Informe de Evolución', 50, 110);
  doc.moveTo(50, 132).lineTo(545, 132).strokeColor('#2d6a4f').lineWidth(2).stroke();

  doc.fontSize(11).font('Helvetica-Bold').fillColor('#2d6a4f')
    .text('Datos del Paciente', 50, 145);

  doc.fontSize(10).font('Helvetica').fillColor('#333');
  doc.text(`Nombre: ${paciente.nombre} ${paciente.apellido}`, 50, 165);
  doc.text(`Fecha de nacimiento: ${new Date(paciente.fecha_nacimiento).toLocaleDateString('es-BO')}`, 50, 180);
  doc.text(`Diagnóstico: ${paciente.diagnostico || 'No especificado'}`, 50, 195);
  doc.text(`Teléfono: ${paciente.telefono || 'No registrado'}`, 300, 165);
  doc.text(`Email: ${paciente.email || 'No registrado'}`, 300, 180);
  doc.text(`Fecha del informe: ${new Date().toLocaleDateString('es-BO')}`, 300, 195);

  doc.moveTo(50, 220).lineTo(545, 220).strokeColor('#e0e0e0').lineWidth(1).stroke();

  doc.fontSize(11).font('Helvetica-Bold').fillColor('#2d6a4f')
    .text('Registro de Sesiones', 50, 235);

  let y = 260;

  historiales.forEach((h, index) => {
    if (y > 700) {
      doc.addPage();
      y = 50;
    }

    doc.rect(50, y, 495, 20).fill('#f0f7f4');
    doc.fontSize(10).font('Helvetica-Bold').fillColor('#2d6a4f')
      .text(`Sesión ${index + 1} — ${new Date(h.fecha).toLocaleDateString('es-BO')}`, 55, y + 5);
    doc.fillColor('#555').text(`Terapeuta: ${h.terapeuta}`, 350, y + 5);
    y += 28;

    if (h.descripcion) {
      doc.fontSize(9).font('Helvetica-Bold').fillColor('#333').text('Descripción:', 55, y);
      y += 13;
      doc.fontSize(9).font('Helvetica').fillColor('#555')
        .text(h.descripcion, 55, y, { width: 485, lineGap: 2 });
      y += doc.heightOfString(h.descripcion, { width: 485 }) + 6;
    }

    if (h.objetivos) {
      doc.fontSize(9).font('Helvetica-Bold').fillColor('#333').text('Objetivos:', 55, y);
      y += 13;
      doc.fontSize(9).font('Helvetica').fillColor('#555')
        .text(h.objetivos, 55, y, { width: 485 });
      y += doc.heightOfString(h.objetivos, { width: 485 }) + 6;
    }

    if (h.logros) {
      doc.fontSize(9).font('Helvetica-Bold').fillColor('#333').text('Logros:', 55, y);
      y += 13;
      doc.fontSize(9).font('Helvetica').fillColor('#555')
        .text(h.logros, 55, y, { width: 485 });
      y += doc.heightOfString(h.logros, { width: 485 }) + 6;
    }

    if (h.proximos_pasos) {
      doc.fontSize(9).font('Helvetica-Bold').fillColor('#333').text('Próximos pasos:', 55, y);
      y += 13;
      doc.fontSize(9).font('Helvetica').fillColor('#555')
        .text(h.proximos_pasos, 55, y, { width: 485 });
      y += doc.heightOfString(h.proximos_pasos, { width: 485 }) + 6;
    }

    y += 10;
    doc.moveTo(50, y).lineTo(545, y).strokeColor('#e0e0e0').lineWidth(0.5).stroke();
    y += 15;
  });

  const pageCount = doc.bufferedPageRange().count;
  for (let i = 0; i < pageCount; i++) {
    doc.switchToPage(i);
    doc.fontSize(8).fillColor('#999')
      .text(`Neurodiverso · Informe confidencial · Página ${i + 1} de ${pageCount}`,
        50, doc.page.height - 40, { align: 'center' });
  }

  doc.end();
};

module.exports = { generarInformePaciente };