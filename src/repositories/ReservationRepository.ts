import { PrismaClient, ReservationStatus } from "@prisma/client";

const prisma = new PrismaClient();

export class ReservationRepository {
  async findAll() {
    return prisma.reservation.findMany({
      include: { guest: true, room: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string) {
    return prisma.reservation.findUnique({
      where: { id },
      include: { guest: true, room: true },
    });
  }

  async findOverlapping(
    roomId: string,
    checkinExpected: Date,
    checkoutExpected: Date,
    excludeId?: string
  ) {
    return prisma.reservation.findMany({
      where: {
        roomId,
        id: excludeId ? { not: excludeId } : undefined,
        status: { notIn: ["CANCELED"] },
        checkinExpected: { lt: checkoutExpected },
        checkoutExpected: { gt: checkinExpected },
      },
    });
  }

  async create(data: {
    guestId: string;
    roomId: string;
    checkinExpected: Date;
    checkoutExpected: Date;
    guestCount: number;
    estimatedAmount: number;
  }) {
    return prisma.reservation.create({
      data,
      include: { guest: true, room: true },
    });
  }

  async updateStatus(
    id: string,
    status: ReservationStatus,
    extra?: object
  ) {
    return prisma.reservation.update({
      where: { id },
      data: { status, ...extra, updatedAt: new Date() },
      include: { guest: true, room: true },
    });
  }
}
