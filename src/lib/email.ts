// import { Resend } from "resend";
import nodemailer from "nodemailer";

// const FormData = require("form-data");
// import Mailgun from "mailgun.js";

// const resend = new Resend(process.env.RESEND_API_KEY);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

type EmailParams = {
  to: string;
  subject: string;
  text: string;
};

export async function sendEmail({ to, subject, text }: EmailParams) {
  try {
    // const data = await resend.emails.send({
    //   from: process.env.RESEND_FROM!,
    const data = await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      text,
    });
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
// const mailgunDomain = process.env.MAILGUN_DOMAIN;
// const mailgunApiKey = process.env.MAILGUN_API_KEY;

// const mailgun = new Mailgun(FormData);
// const mg = mailgun.client({
//   username: "api",
//   key: mailgunApiKey!,
// });

// const messageData = {
//   from: `Nick Olson Codes <noreply@${mailgunDomain}>`,
//   to,
//   subject,
//   text,
// };

// try {
//   const data = await mg.messages.create(mailgunDomain!, messageData);
//   console.log(data);
// } catch (error) {
//   console.error(error);
// }
