import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Fungsi untuk mengambil semua artikel
export async function GET() {
  const articles = await prisma.article.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(articles);
}

// Fungsi untuk membuat artikel baru
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Not Authenticated" }, { status: 401 });
  }

  const { title, content } = await request.json();

  const newArticle = await prisma.article.create({
    data: {
      title,
      content,
      authorId: session.user.id,
    },
  });

  return NextResponse.json(newArticle, { status: 201 });
}
