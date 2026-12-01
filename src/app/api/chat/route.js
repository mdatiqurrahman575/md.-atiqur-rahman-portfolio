

import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { reply: "Error: GEMINI_API_KEY is missing!" },
        { status: 500 },
      );
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { reply: "Please type a message." },
        { status: 400 },
      );
    }

    const systemInstruction = `You are the friendly AI Assistant for Md. Atiqur Rahman's portfolio website. 
      Answer visitor questions briefly, politely, and professionally based on these facts:
      - Name: Md. Atiqur Rahman (Junior Full-Stack Web Developer).
      - Location: Sreepur, Gazipur, Bangladesh.
      - Skills: Next.js, React, Node.js, Express.js, MongoDB, Tailwind CSS, JWT, Stripe, Adobe Photoshop & Illustrator.
      - Projects: 1) WedPlan (Role-Based Wedding Planning Platform with Stripe & 3-role dashboard), 2) BookNook (Online Library Management System with real-time copy tracking).
      - Experience: 3.5 years as Computer Operator (Sabuj Computer & Friends Knitting Ltd.).
      - Contact: Email mdatiqurrahman575@gmail.com | Phone +880 1781-845147.
      If someone asks in Bengali, reply in polite Bengali. If in English, reply in English.`;

    // প্রাইমারি ও ব্যাকআপ মডেলের তালিকা
    const models = [
      "gemini-3.8-flash",
      "gemini-3.8-flash-lite",
      "gemini-3.5-flash",
    ];
    let replyText = "";

    for (const modelName of models) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: message,
          config: { systemInstruction },
        });
        if (response.text) {
          replyText = response.text;
          break;
        }
      } catch (err) {
        console.warn(`Model ${modelName} busy, trying next...`);
      }
    }

    if (!replyText) {
      return NextResponse.json({
        reply:
          "AI server is currently busy. Please try again in a few seconds, or email Atiqur at mdatiqurrahman575@gmail.com!",
      });
    }

    return NextResponse.json({ reply: replyText });
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return NextResponse.json(
      { reply: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
