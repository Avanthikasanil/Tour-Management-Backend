import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // load .env variables

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,       // TLS port
  secure: false,   // false = use TLS
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password
  },
});

export const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `"Tour Management" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`✅ Email sent to ${to}`);
  } catch (err) {
    console.error("❌ Error sending email:", err);
  }
};
