import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";


const prisma = new PrismaClient();


export async function POST(req: Request) {
  const { email, password } = await req.json();

  const worker = await prisma.worker.findUnique({
    where: { email },
  });

  if (!worker) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const isValid = await bcrypt.compare(password, worker.password);

  if (!isValid) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const cookieStore = await cookies(); // ⚠️ IMPORTANT
  cookieStore.set("workerId", worker.id, {
    httpOnly: true,
    path: "/",
  });

  return NextResponse.json({ success: true });
}
