const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendEmail(email, taskTitle) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "New Task Created",
    text: `Your task "${taskTitle}" was created successfully.`,
  });

  console.log("✅ Email sent to", email);
}

module.exports = sendEmail;
