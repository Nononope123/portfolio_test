export const runtime = "nodejs"
import { NextResponse } from "next/server"
import { Resend } from "resend"

console.log("API KEY:", process.env.RESEND_API_KEY)
const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json()

    const data = await resend.emails.send({
      from: "onboarding@resend.dev", // autorisé par défaut
      to: "mvedorisca@gmail.com", // ton mail de réception
      subject: subject || "Nouveau message depuis le portfolio",
      html: `
        <h2>Nouveau message du portfolio</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Sujet :</strong> ${subject}</p>
        <p><strong>Message :</strong></p>
        <p>${message}</p>
      `,
    })

    console.log("[v0] Resend response:", data)

    if (data.error) {
      console.error("[v0] Resend error:", data.error)
      return NextResponse.json({ success: false, error: data.error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("[v0] Unexpected server error:", error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
