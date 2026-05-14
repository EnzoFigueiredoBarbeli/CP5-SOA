import { z } from "zod";

export const CreateReservationDto = z.object({
  guestId: z.string().uuid(),
  roomId: z.string().uuid(),
  checkinExpected: z.string().date(),
  checkoutExpected: z.string().date(),
  guestCount: z.number().int().min(1).default(1),
});

export type CreateReservationInput = z.infer<typeof CreateReservationDto>;
