import { GuestRepository } from "../repositories/GuestRepository";
import { CreateGuestInput, UpdateGuestInput } from "../dtos/guest.dto";
import { NotFoundException } from "../exceptions/AppExceptions";

const repo = new GuestRepository();

export class GuestService {
  async list() {
    return repo.findAll();
  }

  async getById(id: string) {
    const guest = await repo.findById(id);
    if (!guest) throw new NotFoundException("Hóspede");
    return guest;
  }

  async create(data: CreateGuestInput) {
    return repo.create(data);
  }

  async update(id: string, data: UpdateGuestInput) {
    await this.getById(id);
    return repo.update(id, data);
  }

  async delete(id: string) {
    await this.getById(id);
    return repo.delete(id);
  }
}
