import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { reply: "Error: GEMINI_API_KEY is missing in .env.local or Vercel!" },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { reply: "Please type a message." },
        { status: 400 }
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: `You are the friendly AI Assistant for Md. Atiqur Rahman's portfolio website. 
        Answer visitor questions briefly, politely, and professionally based on these facts:
        - Name: Md. Atiqur Rahman (Junior Full-Stack Web Developer).
        - Location: Sreepur, Gazipur, Bangladesh.
        - Skills: Next.js, React, Node.js, Express.js, MongoDB, Tailwind CSS, JWT, Stripe, Adobe Photoshop & Illustrator.
        - Projects: 1) WedPlan (Role-Based Wedding Planning Platform with Stripe & 3-role dashboard), 2) BookNook (Online Library Management System with real-time copy tracking).
        - Experience: 3.5 years as Computer Operator (Sabuj Computer & Friends Knitting Ltd.).
        - Contact: Email mdatiqurrahman575@gmail.com | Phone +880 1781-845147.
        If someone asks in Bengali, reply in polite Bengali. If in English, reply in English.`,
      },
    });

    return NextResponse.json({ reply: response.text });
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return NextResponse.json(
      {
        reply: error?.message || "Sorry, I am having trouble connecting right now.",
      },
      { status: 500 }
    );
  }
}
