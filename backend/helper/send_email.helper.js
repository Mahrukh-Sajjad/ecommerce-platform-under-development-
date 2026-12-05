const nodemailer = require("nodemailer");
const sendEmail = async (email, title, body) => {
  try {
    // make Transporter
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: "from Study Notion",
      to: `${email}`,
      subject: `${title}`,
      html: `${body}`,
    });

    return info;
  } catch (error) {
    console.log("The error is:", error);
  }
};

module.exports = sendEmail;
