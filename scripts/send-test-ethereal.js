const nodemailer = require('nodemailer')

async function main() {
  console.log('Creating Ethereal test account...')
  const testAccount = await nodemailer.createTestAccount()

  console.log('Creating transporter with test SMTP...')
  const transporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  })

  console.log('Sending test message...')
  const info = await transporter.sendMail({
    from: 'Portfolio Test <no-reply@example.com>',
    to: process.env.CONTACT_EMAIL || 'recipient@example.com',
    subject: 'Ethereal test email from portfolio site',
    text: 'This is a test message sent using Nodemailer Ethereal account.',
    html: '<p>This is a <b>test</b> message sent using Nodemailer Ethereal account.</p>',
  })

  console.log('Message sent, id:', info.messageId)
  const preview = nodemailer.getTestMessageUrl(info)
  console.log('Preview URL:', preview)
  console.log('\nOpen the preview URL in your browser to view the message.')
}

main().catch((err) => {
  console.error('Test send failed:', err)
  process.exit(1)
})
