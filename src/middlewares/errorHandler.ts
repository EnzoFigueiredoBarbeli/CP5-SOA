import { Request, Response, NextFunction } from "express";
import { AppException } from "../exceptions/AppExceptions";
import { ZodError } from "zod";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  const timestamp = new Date().toISOString();

  if (err instanceof AppException) {
    return res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
      timestamp,
    });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      code: "VALIDATION_ERROR",
      message: "Dados de entrada inválidos.",
      errors: err.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      })),
      timestamp,
    });
  }

  if ((err as any).code === "P2002") {
    return res.status(409).json({
      code: "CONFLICT",
      message:
        "Registro duplicado: " +
        ((err as any).meta?.target?.join(", ") ?? "campo único violado"),
      timestamp,
    });
  }

  console.error(err);
  return res.status(500).json({
    code: "INTERNAL_SERVER_ERROR",
    message: "Erro interno do servidor.",
    timestamp,
  });
}
