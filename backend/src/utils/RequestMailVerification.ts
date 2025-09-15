import nodemailer from 'nodemailer';
import SMTPTransport from 'nodemailer/lib/smtp-transport';
import Mail from 'nodemailer/lib/mailer';

/**
 * Fields to fill to send an email.
 */
interface EmailOptions {
  from?: string;
  to: string;
  subject: string;
  text: string;
  html: string;
}

/**
 * 🇬🇧 Sends an email using Nodemailer to the specified recipient.
 *
 * @param to - The email address of the recipient.
 * @param subject - The subject of the email.
 * @param text - The plain text content of the email.
 * @param html - The HTML content of the email (for the aspect of the email).
 *
 * @returns A boolean indicating whether the email was sent successfully.
 */
const sendEmail = async ({
  to,
  subject,
  text,
  html,
}: EmailOptions): Promise<boolean> => {
  // Configuration de Nodemailer pour Gmail
  const transporter: Mail<SMTPTransport.SentMessageInfo> =
    nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: 'no-reply@socializus.net',
        clientId: process.env.OAUTH2_CLIENT_ID,
        clientSecret: process.env.OAUTH2_CLIENT_SECRET,
        refreshToken: process.env.OAUTH2_REFRESH_TOKEN,
      },
    });

  // Options de l'email
  const mailOptions: EmailOptions = {
    from: `Socializus <${process.env.MAIL_FROM_ADDRESS}>`, // Expéditeur
    to, // Adresse du destinataire
    subject, // Sujet de l'email
    text,
    html,
  };

  // Envoi de l'email
  try {
    const info: SMTPTransport.SentMessageInfo = await transporter.sendMail(
      mailOptions
    );
    console.info('Email sent: %s', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

export { sendEmail };
