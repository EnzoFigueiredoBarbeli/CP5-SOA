export class AppException extends Error {
  constructor(
    public readonly code: string,
    public readonly message: string,
    public readonly statusCode: number
  ) {
    super(message);
    this.name = "AppException";
  }
}

export class InvalidDateRangeException extends AppException {
  constructor() {
    super(
      "INVALID_DATE_RANGE",
      "A data de checkout deve ser posterior à data de checkin.",
      400
    );
  }
}

export class RoomUnavailableException extends AppException {
  constructor() {
    super(
      "ROOM_UNAVAILABLE",
      "O quarto não está disponível para o período solicitado.",
      409
    );
  }
}

export class CapacityExceededException extends AppException {
  constructor(capacity: number) {
    super(
      "CAPACITY_EXCEEDED",
      `O número de hóspedes excede a capacidade do quarto (máx: ${capacity}).`,
      400
    );
  }
}

export class InvalidReservationStateException extends AppException {
  constructor(detail: string) {
    super("INVALID_RESERVATION_STATE", detail, 409);
  }
}

export class CheckInWindowException extends AppException {
  constructor() {
    super(
      "CHECKIN_WINDOW_VIOLATION",
      "O check-in só pode ser realizado na data prevista de entrada.",
      422
    );
  }
}

export class NotFoundException extends AppException {
  constructor(entity: string) {
    super("NOT_FOUND", `${entity} não encontrado(a).`, 404);
  }
}

export class RoomHasReservationsException extends AppException {
  constructor() {
    super(
      "ROOM_HAS_RESERVATIONS",
      "Não é possível excluir um quarto com reservas. Use o endpoint /deactivate.",
      409
    );
  }
}

export class ConflictException extends AppException {
  constructor(message: string) {
    super("CONFLICT", message, 409);
  }
}
