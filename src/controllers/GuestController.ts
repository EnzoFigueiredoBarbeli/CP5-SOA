import { Request, Response } from "express";
import { GuestService } from "../services/GuestService";
import { CreateGuestDto, UpdateGuestDto } from "../dtos/guest.dto";

const service = new GuestService();

export class GuestController {
  async list(req: Request, res: Response) {
    const guests = await service.list();
    return res.status(200).json(guests);
  }

  async getById(req: Request, res: Response) {
    const guest = await service.getById(req.params.id);
    return res.status(200).json(guest);
  }

  async create(req: Request, res: Response) {
    const data = CreateGuestDto.parse(req.body);
    const guest = await service.create(data);
    return res.status(201).json(guest);
  }

  async update(req: Request, res: Response) {
    const data = UpdateGuestDto.parse(req.body);
    const guest = await service.update(req.params.id, data);
    return res.status(200).json(guest);
  }

  async delete(req: Request, res: Response) {
    await service.delete(req.params.id);
    return res.status(204).send();
  }
}
