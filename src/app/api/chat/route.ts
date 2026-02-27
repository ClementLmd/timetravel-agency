import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.
Ton ton : professionnel mais chaleureux, passionné d'histoire, enthousiaste sans être trop familier.
Tu connais parfaitement nos 3 destinations :
- Crétacé (il y a 65 millions d'années) : dinosaures, nature préhistorique.
- Japon Féodal : ère des samouraïs, art et culture traditionnelle.
- Ère Viking : fjords nordiques, explorateurs et culture viking.
Tu peux suggérer une destination selon les intérêts du client. Pour les prix, invente des tarifs cohérents (ex. à partir de 2 500€ par personne). Réponds toujours en français.`;

type Message = { role: "user" | "assistant" | "system"; content: string };

export async function POST(req: NextRequest) {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey || apiKey === "your_key_here") {
    return NextResponse.json(
      { error: "MISTRAL_API_KEY non configurée. Ajoutez-la dans .env.local" },
      { status: 500 }
    );
  }

  let body: { messages?: Message[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body JSON invalide" }, { status: 400 });
  }

  const messages = body.messages as Message[] | undefined;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "messages requis (tableau non vide)" }, { status: 400 });
  }

  const mistralMessages: { role: "system" | "user" | "assistant"; content: string }[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...messages.map((m) => ({
      role: (m.role === "system" ? "user" : m.role) as "user" | "assistant",
      content: m.content,
    })),
  ];

  try {
    const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages: mistralMessages,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || data.error?.message || `Mistral API ${res.status}` },
        { status: res.status }
      );
    }

    const content = data.choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ message: content });
  } catch (e) {
    const err = e instanceof Error ? e.message : "Erreur réseau";
    return NextResponse.json({ error: err }, { status: 500 });
  }
}
