import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const email = url.searchParams.get("email");

    if (!email) {
      // Pour test, retourner un client fixe (ou le premier client)
      const client = await prisma.client.findFirst({
        select: { id: true, name: true, email: true },
      });
      if (!client) {
        return NextResponse.json({ error: "No client found" }, { status: 404 });
      }
      return NextResponse.json(client);
    }

    // Si email fourni, chercher le client correspondant
    const client = await prisma.client.findUnique({
      where: { email },
      select: { id: true, name: true, email: true },
    });

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    return NextResponse.json(client);
  } catch (error) {
    console.error("Error fetching client:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
