const nodemailer = require("nodemailer");
require("dotenv").config();

async function testEmail() {
  try {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env;
    const smtpPassClean = String(SMTP_PASS).replace(/\s+/g, "");
    
    console.log("SMTP Config:");
    console.log("Host:", SMTP_HOST);
    console.log("Port:", Number(SMTP_PORT));
    console.log("User:", SMTP_USER);
    console.log("Pass (clean length):", smtpPassClean.length);
    console.log("From:", EMAIL_FROM);

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: smtpPassClean },
      connectionTimeout: 20_000,
      greetingTimeout: 20_000,
      socketTimeout: 30_000
    });

    console.log("Verifying connection...");
    await transporter.verify();
    console.log("Verification successful!");

    console.log("Sending test email...");
    await transporter.sendMail({
      from: EMAIL_FROM,
      to: SMTP_USER,
      subject: "Test Email from Shreyas Boutique",
      text: "This is a test email to check SMTP configuration."
    });
    console.log("Test email sent successfully!");
  } catch (error) {
    console.error("Email Error:", error.message);
  }
}

testEmail();
