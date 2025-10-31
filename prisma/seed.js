const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();

async function main() {
  const pw = await bcrypt.hash("Passw0rd!", 10);

  const patient = await prisma.user.upsert({
    where: { email: "patient@demo.test" },
    update: {},
    create: { email: "patient@demo.test", name: "Demo Patient", passwordHash: pw, role: "PATIENT" }
  });

  const doctorUser = await prisma.user.upsert({
    where: { email: "doctor@demo.test" },
    update: {},
    create: { email: "doctor@demo.test", name: "Dr. Demo", passwordHash: pw, role: "DOCTOR" }
  });

  const doc = await prisma.doctorProfile.upsert({
    where: { userId: doctorUser.id },
    update: {},
    create: { userId: doctorUser.id, specialization: "Cardiology", city: "Berlin", bio: "Heart matters." }
  });

  const now = new Date();
  const slotStart = new Date(now.getTime() + 24 * 3600 * 1000);
  slotStart.setHours(10, 0, 0, 0);
  const slotEnd = new Date(slotStart.getTime() + 30 * 60 * 1000);

  await prisma.availability.create({
    data: { doctorId: doc.id, startTime: slotStart, endTime: slotEnd }
  });

  console.log({ patient: patient.email, doctor: doctorUser.email });
}

main().catch(e => console.error(e)).finally(() => prisma.$disconnect());