import { ReservationRepository } from "../repositories/ReservationRepository";
import { RoomRepository } from "../repositories/RoomRepository";
import { GuestRepository } from "../repositories/GuestRepository";
import { CreateReservationInput } from "../dtos/reservation.dto";
import {
  InvalidDateRangeException,
  RoomUnavailableException,
  CapacityExceededException,
  InvalidReservationStateException,
  CheckInWindowException,
  NotFoundException,
} from "../exceptions/AppExceptions";

const repo = new ReservationRepository();
const roomRepo = new RoomRepository();
const guestRepo = new GuestRepository();

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

function toDate(str: string) {
  return new Date(str + "T00:00:00.000Z");
}

export class ReservationService {
  async list() {
    return repo.findAll();
  }

  async getById(id: string) {
    const r = await repo.findById(id);
    if (!r) throw new NotFoundException("Reserva");
    return r;
  }

  async create(data: CreateReservationInput) {
    const checkin = toDate(data.checkinExpected);
    const checkout = toDate(data.checkoutExpected);

    // Regra 1: datas válidas
    if (checkout <= checkin) throw new InvalidDateRangeException();

    // Verificar guest e room
    const guest = await guestRepo.findById(data.guestId);
    if (!guest) throw new NotFoundException("Hóspede");

    const room = await roomRepo.findById(data.roomId);
    if (!room) throw new NotFoundException("Quarto");

    // Regra 3: capacidade
    if (data.guestCount > room.capacity)
      throw new CapacityExceededException(room.capacity);

    // Regra 2: disponibilidade
    const overlaps = await repo.findOverlapping(data.roomId, checkin, checkout);
    if (overlaps.length > 0) throw new RoomUnavailableException();

    const nights = daysBetween(checkin, checkout);
    const estimatedAmount = nights * Number(room.pricePerNight);

    return repo.create({
      guestId: data.guestId,
      roomId: data.roomId,
      checkinExpected: checkin,
      checkoutExpected: checkout,
      guestCount: data.guestCount,
      estimatedAmount,
    });
  }

  async checkIn(id: string) {
    const reservation = await this.getById(id);

    // Regra 4: FSM — só CREATED pode fazer check-in
    if (reservation.status !== "CREATED") {
      throw new InvalidReservationStateException(
        `Não é possível fazer check-in em uma reserva com status '${reservation.status}'.`
      );
    }

    // Regra 5: janela de check-in — deve ser no dia previsto
    const today = new Date().toISOString().slice(0, 10);
    const expected = new Date(reservation.checkinExpected)
      .toISOString()
      .slice(0, 10);
    if (today !== expected) throw new CheckInWindowException();

    return repo.updateStatus(id, "CHECKED_IN", { checkinAt: new Date() });
  }

  async checkOut(id: string) {
    const reservation = await this.getById(id);

    // Regra 4: FSM — só CHECKED_IN pode fazer check-out
    if (reservation.status !== "CHECKED_IN") {
      throw new InvalidReservationStateException(
        `Não é possível fazer check-out em uma reserva com status '${reservation.status}'.`
      );
    }

    const checkoutAt = new Date();
    const checkinAt = reservation.checkinAt!;
    const nights = daysBetween(checkinAt, checkoutAt);
    const finalAmount = nights * Number(reservation.room.pricePerNight);

    return repo.updateStatus(id, "CHECKED_OUT", { checkoutAt, finalAmount });
  }

  async cancel(id: string) {
    const reservation = await this.getById(id);

    // Regra 4: FSM — só CREATED pode cancelar
    if (reservation.status !== "CREATED") {
      throw new InvalidReservationStateException(
        `Não é possível cancelar uma reserva com status '${reservation.status}'. Somente reservas CREATED podem ser canceladas.`
      );
    }

    return repo.updateStatus(id, "CANCELED");
  }
}
