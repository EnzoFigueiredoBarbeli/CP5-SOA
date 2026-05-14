import { Request, Response } from "express";
import { RoomService } from "../services/RoomService";
import { CreateRoomDto, UpdateRoomDto } from "../dtos/room.dto";
import { RoomStatus } from "@prisma/client";

const service = new RoomService();

export class RoomController {
  async list(req: Request, res: Response) {
    const status = req.query.status as RoomStatus | undefined;
    const rooms = await service.list(status);
    return res.status(200).json(rooms);
  }

  async getById(req: Request, res: Response) {
    const room = await service.getById(req.params.id);
    return res.status(200).json(room);
  }

  async create(req: Request, res: Response) {
    const data = CreateRoomDto.parse(req.body);
    const room = await service.create(data);
    return res.status(201).json(room);
  }

  async update(req: Request, res: Response) {
    const data = UpdateRoomDto.parse(req.body);
    const room = await service.update(req.params.id, data);
    return res.status(200).json(room);
  }

  async delete(req: Request, res: Response) {
    await service.delete(req.params.id);
    return res.status(204).send();
  }

  async deactivate(req: Request, res: Response) {
    const room = await service.deactivate(req.params.id);
    return res.status(200).json(room);
  }
}
