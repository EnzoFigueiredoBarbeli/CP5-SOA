import { PrismaClient } from "@prisma/client";
import { CreateGuestInput, UpdateGuestInput } from "../dtos/guest.dto";

const prisma = new PrismaClient();

export class GuestRepository {
  async findAll() {
    return prisma.guest.findMany({ orderBy: { fullName: "asc" } });
  }

  async findById(id: string) {
    return prisma.guest.findUnique({ where: { id } });
  }

  async create(data: CreateGuestInput) {
    return prisma.guest.create({ data });
  }

  async update(id: string, data: UpdateGuestInput) {
    return prisma.guest.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.guest.delete({ where: { id } });
  }
}
