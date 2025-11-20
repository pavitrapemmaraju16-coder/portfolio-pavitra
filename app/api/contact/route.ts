import nodemailer from 'nodemailer'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 })
    }

    const SMTP_HOST = process.env.SMTP_HOST
    const SMTP_PORT = process.env.SMTP_PORT
    const SMTP_USER = process.env.SMTP_USER
    const SMTP_PASS = process.env.SMTP_PASS
    const SMTP_SECURE = process.env.SMTP_SECURE === 'true'
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'pavitrapemmaraju16@gmail.com'

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
      return new Response(JSON.stringify({ error: 'SMTP not configured' }), { status: 500 })
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    })

    const mailOptions = {
      from: `${name} <${email}>`,
      to: CONTACT_EMAIL,
      subject: `Portfolio Contact: ${name}`,
      text: `You received a new message from your portfolio site.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `<p>You received a new message from your portfolio site.</p><p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`,
    }

    await transporter.sendMail(mailOptions)

    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  } catch (err: any) {
    // Don't leak internal errors to client
    console.error('Error in /api/contact', err)
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500 })
  }
}
