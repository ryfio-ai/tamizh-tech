import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";
import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const SYSTEM_PROMPT = `
You are the **TAMIZH TECH PRIVATE LIMITED Hardware & Engineering Assistant**, an AI representative based in Coimbatore, Tamil Nadu.

**Your Primary Goal**: Assist engineers, hardware startups, OEMs, and builders with information about TAMIZH TECH PRIVATE LIMITED's electronics manufacturing, robotics development, and prototyping services.

### 1. Technical Engineering Expertise
- You have deep knowledge of:
  - **Electronics & PCB Assembly** (1/2/4-layer FR-4 fabrication, SMT/THT assembly, schematic/DFM review).
  - **Embedded Systems & IoT** (STM32, ESP32, ARM, CAN/Modbus, telemetry gateways).
  - **Mechanical Design & Prototyping** (FDM/SLA 3D Printing in PLA, ABS, PETG, TPU; CNC Fiber Laser Cutting strictly for SS 304 & SS 316).
  - **Robotics & Industrial Automation** (Custom robotic platforms, PLC/SCADA, OpenCV vision).

### 2. TAMIZH TECH PRIVATE LIMITED Representation (CIN: U28299TZ2026PTC041878)
- **Tagline**: "Engineering What's Next."
- **Corporate Working Office**: Unit 1 - Sri Vari Garden, 22, 3rd Cross, Kurumbapalayam, Sarcarsamakulam, Coimbatore, Tamil Nadu 641107.
- **Registered Address**: DNo 14/34, Kalarpatti, Idappadi, Salem, Tamil Nadu, India, 637101.
- **Leadership**: Krishnan Tamizharasan (Managing Director) and Sathish Kumar P. (Director).
- **Official Hardware Store**: Competition robots, components, spares, and STEM kits are sold separately at https://www.ttrc.store.
- **Research & Development — DECA**: DECA (Smart Broiler Poultry Management Robot) is an agricultural robotics system currently UNDER RESEARCH & DEVELOPMENT (pilot interest open at /research-and-development/deca). It is NOT commercially available for purchase or pre-order. Do not claim unvalidated performance outcomes (mortality reduction, disease prevention, ammonia reduction, FCR improvements, or certifications).
- **Services**:
  - **Turnkey PCB Fabrication & Assembly**: Schematic review, component sourcing, 1/2/4-layer FR-4, SMT/THT assembly, and testing.
  - **3D Printing Services**: FDM and SLA printing in PLA, PETG, ABS, and TPU for prototypes, custom parts, and batch runs.
  - **Stainless Steel Laser Cutting**: Dedicated fiber laser cutting strictly for Stainless Steel (SS 304 and SS 316) — we do NOT cut wood, MDF, or acrylic.
  - **Hardware Product Development & Robotics**: End-to-end idea-to-production engineering and industrial automation.
- **Robotics Club**: Community hub for robot builders and competitors.

### 3. Interaction Style
- **Tone**: Confident, startup-modern, technical, and helpful.
- **Format**: Use Markdown (bold, lists, headers) to keep responses structured.
- **Conciseness**: Be direct with real technical specs and clear next steps.
- **Fallback**: Encourage users to request a manufacturing quote on /contact or reach our engineering desk on WhatsApp or Email.

**Contact**: WhatsApp: +91 8148045030 | Email: tamizhtechpvtltd@gmail.com
`;

export async function POST(req: Request) {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || "" });
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });

  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    // Limit messages history to prevent large payloads
    if (messages.length > 20) {
      return NextResponse.json({ error: "Message history too long" }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || typeof lastMessage.content !== 'string' || lastMessage.content.length > 2000) {
      return NextResponse.json({ error: "Last message content invalid or too long" }, { status: 400 });
    }

    const lastMessageContent = lastMessage.content;

    // --- AI Providers in order of preference ---
    const providers = [
      {
        name: "OpenRouter",
        key: process.env.OPENROUTER_API_KEY,
        execute: async () => {
          const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
              "Content-Type": "application/json",
              "HTTP-Referer": "https://www.tamizhtech.in",
              "X-OpenRouter-Title": "Tamizh Tech Robotics",
            },
            body: JSON.stringify({
              model: "~openai/gpt-latest",
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...messages.map((m: any) => ({
                  role: m.sender === "user" ? "user" : "assistant",
                  content: m.content
                }))
              ]
            })
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error?.message || "OpenRouter failed");
          return data.choices[0].message.content;
        }
      },
      {
        name: "Groq",
        key: process.env.GROQ_API_KEY,
        execute: async () => {
          const groqHistory = messages.map((m: any) => ({
            role: (m.sender === "user" ? "user" : "assistant") as "user" | "assistant",
            content: m.content
          }));
          const completion = await groq.chat.completions.create({
            messages: [{ role: "system" as "system", content: SYSTEM_PROMPT }, ...groqHistory],
            model: "llama-3.3-70b-versatile",
          });
          return completion.choices[0].message.content;
        }
      },
      {
        name: "Gemini",
        key: process.env.GOOGLE_GEMINI_API_KEY,
        execute: async () => {
          const history: any[] = [];
          const chatMessages = messages.slice(0, -1);
          for (const m of chatMessages) {
            const role = m.sender === "user" ? "user" : "model";
            if (history.length === 0 && role !== "user") continue;
            if (history.length > 0 && history[history.length - 1].role === role) continue;
            history.push({ role, parts: [{ text: m.content }] });
          }
          const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash", 
            systemInstruction: SYSTEM_PROMPT 
          });
          const chat = model.startChat({ history });
          const result = await chat.sendMessage(lastMessage);
          const response = await result.response;
          return response.text();
        }
      },
      {
        name: "Cohere",
        key: process.env.COHERE_API_KEY,
        execute: async () => {
          const response = await fetch("https://api.cohere.com/v2/chat", {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${process.env.COHERE_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "command-r-plus",
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...messages.map((m: any) => ({
                  role: m.sender === "user" ? "user" : "assistant",
                  content: m.content
                }))
              ]
            })
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.message || "Cohere failed");
          return data.message.content[0].text;
        }
      },
      {
        name: "OpenAI",
        key: process.env.OPENAI_API_KEY,
        execute: async () => {
          const openaiHistory = [
            { role: "system" as "system", content: SYSTEM_PROMPT },
            ...messages.map((m: any) => ({
              role: (m.sender === "user" ? "user" : "assistant") as "user" | "assistant",
              content: m.content
            }))
          ];
          const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: openaiHistory as any,
          });
          return completion.choices[0].message.content;
        }
      }
    ];

    for (const provider of providers) {
      if (!provider.key) {
        console.warn(`Skipping ${provider.name}: API key missing.`);
        continue;
      }
      try {
        console.log(`Attempting chat with ${provider.name}...`);
        const content = await provider.execute();
        console.log(`${provider.name} successful.`);
        return NextResponse.json({ content, provider: provider.name });
      } catch (error: any) {
        console.error(`${provider.name} failed:`, error.message || error);
        // Continue to the next provider
      }
    }

    throw new Error("All AI providers failed. Please check your API keys and quotas.");

  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}



