// app/api/register/worker/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, profession, location, description, imageUrl } = await req.json();

    // Vérifie si l'email existe déjà
    const existingWorker = await prisma.worker.findUnique({ where: { email } });
    if (existingWorker) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const worker = await prisma.worker.create({
      data: {
        name,
        email,
        password: hashedPassword,
        profession,
        location,
        description,
        imageUrl,
      },
    });

    // Stocke le workerId dans un cookie httpOnly
    const response = NextResponse.json({ success: true, workerId: worker.id });
    response.cookies.set({
      name: "workerId",
      value: worker.id,
      httpOnly: true,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Register Worker Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
