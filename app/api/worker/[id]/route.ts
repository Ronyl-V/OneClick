import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // ⚠ params est une Promise
) {
  try {
    // On "await" la promesse pour obtenir l'id
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ message: "ID manquant" }, { status: 400 });
    }

    await prisma.worker.delete({
      where: { id }, // Prisma attend bien un id
    });

    return NextResponse.json({ message: "Compte supprimé avec succès" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erreur lors de la suppression" },
      { status: 500 }
    );
  }
}
