import { Router } from "express";
import { GuestController } from "../controllers/GuestController";
import { RoomController } from "../controllers/RoomController";
import { ReservationController } from "../controllers/ReservationController";

const router = Router();
const guestCtrl = new GuestController();
const roomCtrl = new RoomController();
const reservationCtrl = new ReservationController();

// Guests
router.get("/guests", (req, res) => guestCtrl.list(req, res));
router.get("/guests/:id", (req, res) => guestCtrl.getById(req, res));
router.post("/guests", (req, res) => guestCtrl.create(req, res));
router.patch("/guests/:id", (req, res) => guestCtrl.update(req, res));
router.delete("/guests/:id", (req, res) => guestCtrl.delete(req, res));

// Rooms
router.get("/rooms", (req, res) => roomCtrl.list(req, res));
router.get("/rooms/:id", (req, res) => roomCtrl.getById(req, res));
router.post("/rooms", (req, res) => roomCtrl.create(req, res));
router.patch("/rooms/:id", (req, res) => roomCtrl.update(req, res));
router.delete("/rooms/:id", (req, res) => roomCtrl.delete(req, res));
router.patch("/rooms/:id/deactivate", (req, res) => roomCtrl.deactivate(req, res));

// Reservations
router.get("/reservations", (req, res) => reservationCtrl.list(req, res));
router.get("/reservations/:id", (req, res) => reservationCtrl.getById(req, res));
router.post("/reservations", (req, res) => reservationCtrl.create(req, res));
router.post("/reservations/:id/checkin", (req, res) => reservationCtrl.checkIn(req, res));
router.post("/reservations/:id/checkout", (req, res) => reservationCtrl.checkOut(req, res));
router.post("/reservations/:id/cancel", (req, res) => reservationCtrl.cancel(req, res));

export default router;
