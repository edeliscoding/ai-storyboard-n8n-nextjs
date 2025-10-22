import { auth } from "@clerk/nextjs/server";

export async function POST(req) {
  const { userId } = await auth();
  console.log("userid", userId);
  const body = await req.json();
  const { title, prompt } = body;

  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const response = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, prompt, userId }),
  });

  const data = await response.json();
  return Response.json(data);
}
