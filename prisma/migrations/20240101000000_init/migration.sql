-- CreateEnum
CREATE TYPE "RoomType" AS ENUM ('STANDARD', 'DELUXE', 'SUITE');
CREATE TYPE "RoomStatus" AS ENUM ('ATIVO', 'INATIVO');
CREATE TYPE "ReservationStatus" AS ENUM ('CREATED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELED');

-- CreateTable guests
CREATE TABLE "guests" (
    "id" CHAR(36) NOT NULL,
    "full_name" VARCHAR(120) NOT NULL,
    "document" VARCHAR(30) NOT NULL,
    "email" VARCHAR(120) NOT NULL,
    "phone" VARCHAR(30),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "pk_guests" PRIMARY KEY ("id"),
    CONSTRAINT "uq_guests_document" UNIQUE ("document"),
    CONSTRAINT "uq_guests_email" UNIQUE ("email")
);

-- CreateTable rooms
CREATE TABLE "rooms" (
    "id" CHAR(36) NOT NULL,
    "number" INTEGER NOT NULL,
    "type" "RoomType" NOT NULL,
    "capacity" INTEGER NOT NULL,
    "price_per_night" DECIMAL(10,2) NOT NULL,
    "status" "RoomStatus" NOT NULL DEFAULT 'ATIVO',
    CONSTRAINT "pk_rooms" PRIMARY KEY ("id"),
    CONSTRAINT "uq_rooms_number" UNIQUE ("number")
);

-- CreateTable reservations
CREATE TABLE "reservations" (
    "id" CHAR(36) NOT NULL,
    "guest_id" CHAR(36) NOT NULL,
    "room_id" CHAR(36) NOT NULL,
    "checkin_expected" DATE NOT NULL,
    "checkout_expected" DATE NOT NULL,
    "checkin_at" TIMESTAMP(3),
    "checkout_at" TIMESTAMP(3),
    "status" "ReservationStatus" NOT NULL DEFAULT 'CREATED',
    "estimated_amount" DECIMAL(10,2),
    "final_amount" DECIMAL(10,2),
    "guest_count" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    CONSTRAINT "pk_reservations" PRIMARY KEY ("id"),
    CONSTRAINT "fk_reservations_guest" FOREIGN KEY ("guest_id") REFERENCES "guests"("id") ON DELETE RESTRICT,
    CONSTRAINT "fk_reservations_room" FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE RESTRICT
);

-- CreateIndex
CREATE INDEX "idx_rooms_status" ON "rooms"("status");
CREATE INDEX "idx_reservations_room" ON "reservations"("room_id");
CREATE INDEX "idx_reservations_status" ON "reservations"("status");
CREATE INDEX "idx_reservations_date_range" ON "reservations"("checkin_expected", "checkout_expected");
