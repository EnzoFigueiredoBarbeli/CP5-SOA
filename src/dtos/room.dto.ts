import { z } from "zod";

export const CreateRoomDto = z.object({
  number: z.number().int().positive(),
  type: z.enum(["STANDARD", "DELUXE", "SUITE"]),
  capacity: z.number().int().min(1),
  pricePerNight: z.number().positive(),
});

export const UpdateRoomDto = CreateRoomDto.partial();

export type CreateRoomInput = z.infer<typeof CreateRoomDto>;
export type UpdateRoomInput = z.infer<typeof UpdateRoomDto>;
