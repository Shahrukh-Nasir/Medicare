import prisma from "@/src/lib/prisma";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const city = searchParams.get("city") || "";

  const docs = await prisma.doctorProfile.findMany({
    where: {
      AND: [
        q ? { specialization: { contains: q, mode: "insensitive" } } : {},
        city ? { city: { equals: city, mode: "insensitive" } } : {}
      ]
    },
    include: { user: { select: { name: true, email: true } } }
  });

  return new Response(JSON.stringify(docs), { status: 200, headers: { "Content-Type": "application/json" } });
}