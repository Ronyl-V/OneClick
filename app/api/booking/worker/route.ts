// app/api/booking/worker/route.ts
import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dynamic = "force-dynamic"; // ⚡ Empêche le build statique, force le SSR

export async function GET() {
  try {
    // Récupérer les réservations du worker courant
    // ⚠️ Ici, adapte la logique pour ton auth/session
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
      take: 50, // limite pour éviter de surcharger la page
    });

    return NextResponse.json(bookings);
  } catch (err) {
    console.error("Erreur API bookings:", err);
    return NextResponse.json(
      { error: "Impossible de récupérer les réservations" },
      { status: 500 }
    );
  }
}
