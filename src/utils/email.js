const nodemailer = require('nodemailer')

exports.sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    // host: process.env.EMAIL_HOST,
    // port: process.env.EMAIL_PORT,
    service: 'gmail',
    auth: {
      // user: process.env.EMAIL_USERNAME,
      // pass: process.env.EMAIL_PASSWORD,
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD
    }
  })
  const mailOptions = {
    from: process.env.EMAIL_USERNAME,
    to: options.email,
    subject: options.subject,
    html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; background-color:rgb(202, 224, 203); text-align: center;">
                <div style="max-width: 500px; background: white; padding: 20px; border-radius: 10px; box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);">
                    <h2 style="color: rgb(54, 179, 98)">📩 You have a new message! </h2>
                    <p style="font-size: 16px; color: #333;">${options.message}</p>
                    <h1 style="color:rgb(40, 155, 80);font-size: 32px;">${options.OTP}</h1>
                    <hr style="border: none; height: 1px; background: #ddd;">
                    <p style="font-size: 14px; color: #555;">📧 From : <strong> A2Z </strong></p>
                    <footer style="margin-top: 10px; font-size: 12px; color: #888;">
                        <p>🤖This is an automatically generated email, please do not reply.</p>
                    </footer>
                </div>
            </div>
        `
  }

  await transporter.sendMail(mailOptions)
}
