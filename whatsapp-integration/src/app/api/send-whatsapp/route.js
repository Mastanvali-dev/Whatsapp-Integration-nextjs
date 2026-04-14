import Twilio from "twilio";

export async function POST(req) {
  console.log("🔥 SEND WHATSAPP API HIT");

  try {
    const data = await req.json();
    console.log("Incoming data:", data);

    const { phone, message } = data;

    const client = Twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );

    console.log("📡 Sending to:", phone);

    const response = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${phone}`,
      body: message,
    });

    console.log("✅ TWILIO RESPONSE:", response);

    return Response.json({ success: true, sid: response.sid });

  } catch (error) {
    console.error("❌ TWILIO ERROR:", error);
    return Response.json({ success: false, error: error.message });
  }
}