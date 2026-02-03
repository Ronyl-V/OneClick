import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const data = await req.json();
  const { clientId, workerId, content } = data;

  if (!clientId || !workerId || !content) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  try {
    const message = await prisma.message.create({
      data: {
        content,
        clientId,
        workerId,
      },
    });

    const booking = await prisma.booking.create({
      data: {
        clientId,
        workerId,
      },
    });

    await prisma.worker.update({
      where: { id: workerId },
      data: { hasNewBooking: true },
    });

    return NextResponse.json({ message, booking });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
