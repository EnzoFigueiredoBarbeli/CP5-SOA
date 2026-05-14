import { RoomRepository } from "../repositories/RoomRepository";
import { CreateRoomInput, UpdateRoomInput } from "../dtos/room.dto";
import {
  NotFoundException,
  RoomHasReservationsException,
} from "../exceptions/AppExceptions";
import { RoomStatus } from "@prisma/client";

const repo = new RoomRepository();

export class RoomService {
  async list(status?: RoomStatus) {
    return repo.findAll(status);
  }

  async getById(id: string) {
    const room = await repo.findById(id);
    if (!room) throw new NotFoundException("Quarto");
    return room;
  }

  async create(data: CreateRoomInput) {
    return repo.create(data);
  }

  async update(id: string, data: UpdateRoomInput) {
    await this.getById(id);
    return repo.update(id, data);
  }

  async delete(id: string) {
    await this.getById(id);
    const hasRes = await repo.hasReservations(id);
    if (hasRes) throw new RoomHasReservationsException();
    return repo.delete(id);
  }

  async deactivate(id: string) {
    await this.getById(id);
    return repo.deactivate(id);
  }
}
