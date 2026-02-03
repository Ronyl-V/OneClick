import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client"; // <- importer PrismaClient
import bcrypt from "bcryptjs";

const prisma = new PrismaClient(); 

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await prisma.client.create({
      data: { name, email, password: hashedPassword },
    });

    return NextResponse.json(
      { id: client.id, name: client.name, email: client.email },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("API error:", error);

    if (error.code === "P2002" && error.meta?.target?.includes("email")) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    return NextResponse.json({ error: "Failed to register client" }, { status: 500 });
  }
}
