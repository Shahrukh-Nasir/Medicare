import prisma from "@/src/lib/prisma";

export async function GET(req, { params }) {
  const slots = await prisma.availability.findMany({
    where: { doctorId: params.id },
    orderBy: { startTime: "asc" }
  });
  return new Response(JSON.stringify(slots), { status: 200, headers: { "Content-Type": "application/json" } });
}