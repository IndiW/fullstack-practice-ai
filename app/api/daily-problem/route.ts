import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello World" });
}

export async function POST(request: Request) {
  const post = await prisma.dailyProblem.create({
    data: {
      title: "Temp title",
      date: new Date(),
      content: "",
    },
  });
  return "Hello World";
}
