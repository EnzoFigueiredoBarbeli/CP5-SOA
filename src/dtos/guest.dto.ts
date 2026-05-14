import { z } from "zod";

export const CreateGuestDto = z.object({
  fullName: z.string().min(3).max(120),
  document: z.string().min(5).max(30),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
});

export const UpdateGuestDto = CreateGuestDto.partial();

export type CreateGuestInput = z.infer<typeof CreateGuestDto>;
export type UpdateGuestInput = z.infer<typeof UpdateGuestDto>;
