import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.guest.createMany({
    data: [
      {
        id: "11111111-1111-1111-1111-111111111111",
        fullName: "Ana Silva",
        document: "12345678901",
        email: "ana@example.com",
        phone: "+55-11-99999-1111",
      },
      {
        id: "22222222-2222-2222-2222-222222222222",
        fullName: "Bruno Souza",
        document: "98765432100",
        email: "bruno@example.com",
        phone: "+55-21-98888-2222",
      },
    ],
    skipDuplicates: true,
  });

  await prisma.room.createMany({
    data: [
      {
        id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        number: 101,
        type: "STANDARD",
        capacity: 2,
        pricePerNight: 250.0,
        status: "ATIVO",
      },
      {
        id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
        number: 201,
        type: "DELUXE",
        capacity: 3,
        pricePerNight: 380.0,
        status: "ATIVO",
      },
      {
        id: "cccccccc-cccc-cccc-cccc-cccccccccccc",
        number: 301,
        type: "SUITE",
        capacity: 4,
        pricePerNight: 520.0,
        status: "ATIVO",
      },
    ],
    skipDuplicates: true,
  });

  await prisma.reservation.createMany({
    data: [
      {
        id: "99999999-9999-9999-9999-999999999999",
        guestId: "11111111-1111-1111-1111-111111111111",
        roomId: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        checkinExpected: new Date("2025-11-05"),
        checkoutExpected: new Date("2025-11-07"),
        status: "CREATED",
        estimatedAmount: 500.0,
        guestCount: 1,
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Seed executado com sucesso!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
