export const swaggerDocument = {
  openapi: "3.0.3",
  info: {
    title: "SisHotel — API de Reservas de Hotel",
    version: "1.0.0",
    description: "API REST para gestão de hóspedes, quartos e reservas de hotel.",
  },
  servers: [{ url: "http://localhost:3000/api/v1" }],
  tags: [
    { name: "Guests", description: "Gestão de hóspedes" },
    { name: "Rooms", description: "Gestão de quartos" },
    { name: "Reservations", description: "Gestão de reservas" },
  ],
  paths: {
    "/guests": {
      get: {
        tags: ["Guests"],
        summary: "Listar todos os hóspedes",
        responses: { "200": { description: "Lista de hóspedes" } },
      },
      post: {
        tags: ["Guests"],
        summary: "Cadastrar hóspede",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateGuest" },
              example: {
                fullName: "João Pereira",
                document: "12345678900",
                email: "joao@email.com",
                phone: "+55-11-91234-5678",
              },
            },
          },
        },
        responses: {
          "201": { description: "Hóspede criado" },
          "400": { description: "Dados inválidos" },
          "409": { description: "Documento ou e-mail já cadastrado" },
        },
      },
    },
    "/guests/{id}": {
      get: {
        tags: ["Guests"],
        summary: "Buscar hóspede por ID",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: { "200": { description: "Hóspede encontrado" }, "404": { description: "Não encontrado" } },
      },
      patch: {
        tags: ["Guests"],
        summary: "Atualizar hóspede",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/CreateGuest" } } } },
        responses: { "200": { description: "Hóspede atualizado" }, "404": { description: "Não encontrado" } },
      },
      delete: {
        tags: ["Guests"],
        summary: "Remover hóspede",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: { "204": { description: "Removido" }, "404": { description: "Não encontrado" } },
      },
    },
    "/rooms": {
      get: {
        tags: ["Rooms"],
        summary: "Listar quartos",
        parameters: [{ name: "status", in: "query", schema: { type: "string", enum: ["ATIVO", "INATIVO"] } }],
        responses: { "200": { description: "Lista de quartos" } },
      },
      post: {
        tags: ["Rooms"],
        summary: "Cadastrar quarto",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateRoom" },
              example: { number: 401, type: "SUITE", capacity: 4, pricePerNight: 650.0 },
            },
          },
        },
        responses: {
          "201": { description: "Quarto criado" },
          "400": { description: "Dados inválidos" },
          "409": { description: "Número de quarto já existe" },
        },
      },
    },
    "/rooms/{id}": {
      get: { tags: ["Rooms"], summary: "Buscar quarto por ID", parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }], responses: { "200": { description: "Quarto" }, "404": { description: "Não encontrado" } } },
      patch: { tags: ["Rooms"], summary: "Atualizar quarto", parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }], requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/CreateRoom" } } } }, responses: { "200": { description: "Quarto atualizado" } } },
      delete: { tags: ["Rooms"], summary: "Remover quarto (apenas sem reservas)", parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }], responses: { "204": { description: "Removido" }, "409": { description: "Quarto possui reservas — use /deactivate" } } },
    },
    "/rooms/{id}/deactivate": {
      patch: {
        tags: ["Rooms"],
        summary: "Desativar quarto (soft delete)",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: { "200": { description: "Quarto desativado" } },
      },
    },
    "/reservations": {
      get: { tags: ["Reservations"], summary: "Listar todas as reservas", responses: { "200": { description: "Lista de reservas" } } },
      post: {
        tags: ["Reservations"],
        summary: "Criar reserva",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateReservation" },
              example: {
                guestId: "11111111-1111-1111-1111-111111111111",
                roomId: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
                checkinExpected: "2025-12-10",
                checkoutExpected: "2025-12-13",
                guestCount: 2,
              },
            },
          },
        },
        responses: {
          "201": { description: "Reserva criada com estimatedAmount calculado" },
          "400": { description: "Datas inválidas ou capacidade excedida" },
          "409": { description: "Quarto indisponível no período" },
        },
      },
    },
    "/reservations/{id}": {
      get: { tags: ["Reservations"], summary: "Buscar reserva por ID", parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }], responses: { "200": { description: "Reserva" }, "404": { description: "Não encontrada" } } },
    },
    "/reservations/{id}/checkin": {
      post: {
        tags: ["Reservations"],
        summary: "Realizar check-in (status: CREATED → CHECKED_IN)",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Check-in realizado" },
          "409": { description: "Status inválido para check-in" },
          "422": { description: "Fora da janela de check-in (deve ser no dia previsto)" },
        },
      },
    },
    "/reservations/{id}/checkout": {
      post: {
        tags: ["Reservations"],
        summary: "Realizar check-out e calcular valor final (status: CHECKED_IN → CHECKED_OUT)",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Check-out realizado com finalAmount calculado" },
          "409": { description: "Status inválido para check-out" },
        },
      },
    },
    "/reservations/{id}/cancel": {
      post: {
        tags: ["Reservations"],
        summary: "Cancelar reserva (somente status CREATED)",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Reserva cancelada" },
          "409": { description: "Reserva não pode ser cancelada no estado atual" },
        },
      },
    },
  },
  components: {
    schemas: {
      CreateGuest: {
        type: "object",
        required: ["fullName", "document", "email"],
        properties: {
          fullName: { type: "string", minLength: 3 },
          document: { type: "string" },
          email: { type: "string", format: "email" },
          phone: { type: "string" },
        },
      },
      CreateRoom: {
        type: "object",
        required: ["number", "type", "capacity", "pricePerNight"],
        properties: {
          number: { type: "integer" },
          type: { type: "string", enum: ["STANDARD", "DELUXE", "SUITE"] },
          capacity: { type: "integer", minimum: 1 },
          pricePerNight: { type: "number" },
        },
      },
      CreateReservation: {
        type: "object",
        required: ["guestId", "roomId", "checkinExpected", "checkoutExpected"],
        properties: {
          guestId: { type: "string", format: "uuid" },
          roomId: { type: "string", format: "uuid" },
          checkinExpected: { type: "string", format: "date" },
          checkoutExpected: { type: "string", format: "date" },
          guestCount: { type: "integer", minimum: 1, default: 1 },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          code: { type: "string" },
          message: { type: "string" },
          timestamp: { type: "string", format: "date-time" },
        },
      },
    },
  },
};
