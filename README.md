#  SisHotel — API REST de Reservas de Hotel

## Stack
- **Runtime:** Node.js 20+
- **Linguagem:** TypeScript
- **Framework:** Express
- **ORM:** Prisma
- **Banco:** PostgreSQL 15+
- **Validação:** Zod
- **Documentação:** Swagger / OpenAPI 3.0

---

## Como executar localmente

### Pré-requisitos
- Node.js 20+
- PostgreSQL rodando localmente (ou Docker)

### Passos

```bash
# 1. Instale as dependências
npm install

# 2. Configure as variáveis de ambiente
cp .env.example .env
# Edite .env com sua string de conexão PostgreSQL

# 3. Execute as migrações (cria as tabelas)
npx prisma migrate deploy

# 4. Popule com dados de seed
npm run seed

# 5. Inicie o servidor
npm run dev
```

### Com Docker (banco de dados)
```bash
docker run -d \
  --name sishotel-db \
  -e POSTGRES_PASSWORD=senha \
  -e POSTGRES_DB=sishotel \
  -p 5432:5432 \
  postgres:15
```

### URLs
- **API:** `http://localhost:3000/api/v1`
- **Swagger:** `http://localhost:3000/api-docs`
- **Health:** `http://localhost:3000/health`

---

## Banco e migrações

Migrações versionadas via **Prisma Migrate** em `prisma/migrations/`.

| Comando | Descrição |
|---|---|
| `npx prisma migrate dev` | Cria nova migração (dev) |
| `npx prisma migrate deploy` | Aplica migrações (prod/ci) |
| `npm run seed` | Popula dados iniciais |
| `npx prisma studio` | Interface visual do banco |

---

## Endpoints

### Hóspedes
| Método | Rota | Descrição | Status |
|---|---|---|---|
| GET | `/api/v1/guests` | Listar todos | 200 |
| GET | `/api/v1/guests/:id` | Buscar por ID | 200 / 404 |
| POST | `/api/v1/guests` | Cadastrar | 201 / 400 / 409 |
| PATCH | `/api/v1/guests/:id` | Atualizar | 200 / 404 |
| DELETE | `/api/v1/guests/:id` | Remover | 204 / 404 |

### Quartos
| Método | Rota | Descrição | Status |
|---|---|---|---|
| GET | `/api/v1/rooms` | Listar (`?status=ATIVO`) | 200 |
| GET | `/api/v1/rooms/:id` | Buscar por ID | 200 / 404 |
| POST | `/api/v1/rooms` | Cadastrar | 201 / 400 / 409 |
| PATCH | `/api/v1/rooms/:id` | Atualizar | 200 / 404 |
| DELETE | `/api/v1/rooms/:id` | Remover (sem reservas) | 204 / 409 |
| PATCH | `/api/v1/rooms/:id/deactivate` | Desativar (soft delete) | 200 / 404 |

### Reservas
| Método | Rota | Descrição | Status |
|---|---|---|---|
| GET | `/api/v1/reservations` | Listar todas | 200 |
| GET | `/api/v1/reservations/:id` | Buscar por ID | 200 / 404 |
| POST | `/api/v1/reservations` | Criar reserva | 201 / 400 / 409 |
| POST | `/api/v1/reservations/:id/checkin` | Realizar check-in | 200 / 409 / 422 |
| POST | `/api/v1/reservations/:id/checkout` | Realizar check-out | 200 / 409 |
| POST | `/api/v1/reservations/:id/cancel` | Cancelar reserva | 200 / 409 |

---

## Exemplos cURL

### Criar hóspede
```bash
curl -X POST http://localhost:3000/api/v1/guests \
  -H "Content-Type: application/json" \
  -d '{"fullName":"João Pereira","document":"11122233300","email":"joao@email.com","phone":"+55-11-91234-5678"}'
```

### Criar reserva
```bash
curl -X POST http://localhost:3000/api/v1/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "guestId":"11111111-1111-1111-1111-111111111111",
    "roomId":"bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    "checkinExpected":"2025-12-10",
    "checkoutExpected":"2025-12-13",
    "guestCount":2
  }'
```

### Check-in
```bash
curl -X POST http://localhost:3000/api/v1/reservations/<ID>/checkin
```

### Check-out
```bash
curl -X POST http://localhost:3000/api/v1/reservations/<ID>/checkout
```

### Cancelar
```bash
curl -X POST http://localhost:3000/api/v1/reservations/<ID>/cancel
```

---

## Payload de erro padrão

```json
{
  "code": "ROOM_UNAVAILABLE",
  "message": "O quarto não está disponível para o período solicitado.",
  "timestamp": "2025-12-01T14:30:00.000Z"
}
```

---

## Decisões de Arquitetura (ADRs)

### ADR 1 — Arquitetura em 3 camadas (MVC)
- **Controller:** valida input via Zod, delega ao Service
- **Service:** regras de negócio e FSM de status
- **Repository:** acesso ao banco via Prisma

```
Request → Controller (Zod) → Service (regras) → Repository (Prisma) → PostgreSQL
```

### ADR 2 — Prisma Migrate para migrações versionadas
Integração nativa com TypeScript e geração automática de tipos, eliminando divergências entre modelo e banco. Migrações ficam em `prisma/migrations/` com timestamps como versão.

### ADR 3 — Janela de check-in = dia exato previsto
O check-in só pode ser feito na data exata de `checkinExpected`. Retorna `422 Unprocessable Entity` fora do dia. Política pode ser flexibilizada em `ReservationService.checkIn()` alterando a comparação de datas.

---

## FSM — Ciclo de vida da Reserva

```
CREATED ──► CHECKED_IN ──► CHECKED_OUT
   │
   └──► CANCELED
```

---

## 📋 Status Codes

| Código | Situação |
|---|---|
| 200 | Operação bem-sucedida |
| 201 | Recurso criado |
| 204 | Removido (sem body) |
| 400 | Validação / datas / capacidade |
| 404 | Recurso não encontrado |
| 409 | Conflito (indisponível, status inválido, duplicidade) |
| 422 | Fora da janela de check-in |
| 500 | Erro interno |
