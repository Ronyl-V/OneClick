import { NextResponse } from "next/server";
import { getCurrentWorkerId } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const workerId = await getCurrentWorkerId();

    const worker = await prisma.worker.findUnique({
      where: { id: workerId },
    });

    if (!worker) {
      return NextResponse.json({ error: "Worker not found" }, { status: 404 });
    }

    return NextResponse.json(worker);
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

