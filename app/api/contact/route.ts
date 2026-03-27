import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, message } = await req.json()

  const { error } = await resend.emails.send({
    from: 'Portfolio <onboarding@resend.dev>',
    to: 'seguoostdijk730@gmail.com',
    replyTo: email,
    subject: `Contacto desde portfolio - ${name}`,
    text: `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  await resend.emails.send({
    from: 'Segundo Oostdijk <onboarding@resend.dev>',
    to: email,
    subject: 'Recibí tu mensaje',
    text: `Hola ${name},\n\nGracias por escribirme. Recibí tu mensaje, te respondo a la brevedad.\n\nSaludos,\nSegundo Oostdijk`,
  })

  return NextResponse.json({ success: true })
}
