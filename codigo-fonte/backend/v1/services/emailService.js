require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.BREVO_USER,
    pass: process.env.BREVO_SMTP_KEY,
  },
});

async function enviarEmail({ to, subject, html }) {
  const mailOptions = {
    from: process.env.BREVO_SENDER,
    to,
    subject,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email enviado:", info.response);
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    throw error;
  }
}

module.exports = { enviarEmail };