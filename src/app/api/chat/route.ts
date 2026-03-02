export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    
    // Direct process.env check
    const API_KEY = process.env.GOOGLE_API_KEY; 

    // Terminal mein ye check karein
    console.log("--- SYSTEM CHECK ---");
    console.log("Key Found in Environment:", API_KEY ? "YES" : "NO");
    
    if (!API_KEY) {
      return new Response(JSON.stringify({ 
        text: "System Error: .env.local file project mein toh hai magar Next.js usay load nahi kar raha. Aik baar Terminal band kar ke 'npm run dev' dobara likhen." 
      }), { status: 200 });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }],
      }),
    });

    const data = await response.json();

    if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
      const aiText = data.candidates[0].content.parts[0].text;
      return new Response(JSON.stringify({ text: aiText }), { status: 200 });
    }

    return new Response(JSON.stringify({ text: "Google se connection toh hua par jawab nahi mila." }), { status: 200 });

  } catch (error: any) {
    return new Response(JSON.stringify({ text: "System Error: " + error.message }), { status: 200 });
  }
}