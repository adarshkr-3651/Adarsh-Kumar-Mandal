import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    // Process contact form message (log or dispatch notification)
    console.log(`[Contact Form Received] Name: ${name}, Email: ${email}`);

    return NextResponse.json(
      { success: true, message: "Thank you for getting in touch!" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process message." },
      { status: 500 }
    );
  }
}
