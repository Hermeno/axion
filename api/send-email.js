const nodemailer = require('nodemailer');

async function handler(req, res) {
  // Apenas POST permitido
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { nome, email, mensagem } = req.body;

  // Validação
  if (!nome || !email || !mensagem) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Email inválido' });
  }

  try {
    // Verificar se as variáveis de ambiente estão definidas
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return res.status(500).json({ error: 'Credenciais SMTP não configuradas. Configure no Vercel Dashboard.' });
    }

    // Criar transportador
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Preparar email
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: 'herminiomacamo6@gmail.com',
      replyTo: email,
      subject: `Nova Mensagem de Contacto de ${nome}`,
      html: `
        <h2>Nova Mensagem de Contacto</h2>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${mensagem.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Responder para: ${email}</small></p>
      `,
    };

    // Enviar email
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: 'Email enviado com sucesso' });
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return res.status(500).json({ error: 'Erro ao enviar email. Tente novamente mais tarde.' });
  }
}

module.exports = { default: handler };
