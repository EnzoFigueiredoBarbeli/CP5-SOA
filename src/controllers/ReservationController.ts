import { Request, Response } from "express";
import { ReservationService } from "../services/ReservationService";
import { CreateReservationDto } from "../dtos/reservation.dto";

const service = new ReservationService();

export class ReservationController {
  async list(req: Request, res: Response) {
    const reservations = await service.list();
    return res.status(200).json(reservations);
  }

  async getById(req: Request, res: Response) {
    const reservation = await service.getById(req.params.id);
    return res.status(200).json(reservation);
  }

  async create(req: Request, res: Response) {
    const data = CreateReservationDto.parse(req.body);
    const reservation = await service.create(data);
    return res.status(201).json(reservation);
  }

  async checkIn(req: Request, res: Response) {
    const reservation = await service.checkIn(req.params.id);
    return res.status(200).json(reservation);
  }

  async checkOut(req: Request, res: Response) {
    const reservation = await service.checkOut(req.params.id);
    return res.status(200).json(reservation);
  }

  async cancel(req: Request, res: Response) {
    const reservation = await service.cancel(req.params.id);
    return res.status(200).json(reservation);
  }
}
