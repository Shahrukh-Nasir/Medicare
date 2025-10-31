import prisma from "@/src/lib/prisma";
import { authOptions } from "@/src/lib/auth";
import { getServerSession } from "next-auth";
import { z } from "zod";

const CreateSchema = z.object({
  doctorId: z.string(),
  startTime: z.string(),
  endTime: z.string()
});

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const body = await req.json();
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: "Invalid input" }), { status: 400 });
  }

  const patient = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!patient) return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });

  const { doctorId, startTime, endTime } = parsed.data;

  try {
    const available = await prisma.availability.findFirst({
      where: {
        doctorId,
        startTime: { lte: new Date(startTime) },
        endTime:   { gte: new Date(endTime) }
      }
    });
    if (!available) {
      return new Response(JSON.stringify({ error: "Not in availability" }), { status: 409 });
    }

    const appt = await prisma.$transaction(async (tx) => {
      const overlap = await tx.appointment.findFirst({
        where: {
          doctorId,
          startTime: { lt: new Date(endTime) },
          endTime:   { gt: new Date(startTime) }
        }
      });
      if (overlap) throw new Error("Doctor already booked in this interval");

      return tx.appointment.create({
        data: {
          doctorId,
          patientId: patient.id,
          startTime: new Date(startTime),
          endTime:   new Date(endTime),
          status: "PENDING"
        }
      });
    });

    return new Response(JSON.stringify(appt), { status: 201, headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message || "Booking failed" }), { status: 409 });
  }
}