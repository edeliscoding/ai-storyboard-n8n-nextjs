import prisma from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const stories = await prisma.story.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(stories);
}
