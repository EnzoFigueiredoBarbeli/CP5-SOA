import { PrismaClient, RoomStatus } from "@prisma/client";
import { CreateRoomInput, UpdateRoomInput } from "../dtos/room.dto";

const prisma = new PrismaClient();

export class RoomRepository {
  async findAll(status?: RoomStatus) {
    return prisma.room.findMany({
      where: status ? { status } : undefined,
      orderBy: { number: "asc" },
    });
  }

  async findById(id: string) {
    return prisma.room.findUnique({ where: { id } });
  }

  async hasReservations(id: string) {
    const count = await prisma.reservation.count({ where: { roomId: id } });
    return count > 0;
  }

  async create(data: CreateRoomInput) {
    return prisma.room.create({
      data: { ...data, pricePerNight: data.pricePerNight },
    });
  }

  async update(id: string, data: UpdateRoomInput) {
    return prisma.room.update({ where: { id }, data });
  }

  async deactivate(id: string) {
    return prisma.room.update({
      where: { id },
      data: { status: "INATIVO" },
    });
  }

  async delete(id: string) {
    return prisma.room.delete({ where: { id } });
  }
}
