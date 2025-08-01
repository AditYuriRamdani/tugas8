import Link from "next/link";
import prisma from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

async function getArticles() {
  // Ambil semua artikel beserta nama penulisnya, diurutkan dari yang terbaru
  const articles = await prisma.article.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
  return articles;
}

export default async function Home() {
  const articles = await getArticles();

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex justify-between items-center mb-10 pb-4 border-b">
        <h1 className="text-4xl font-bold tracking-tight">Portal Artikel</h1>
        <Button asChild>
          <Link href="/dashboard">Dashboard Penulis</Link>
        </Button>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground">
            Belum ada artikel yang dipublikasikan.
          </p>
        ) : (
          articles.map((article) => (
            <Card key={article.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription>
                  Oleh {article.author.name} pada{" "}
                  {new Date(article.createdAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">
                  {article.content.substring(0, 120)}...
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" disabled>
                  Baca Selengkapnya
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </main>
    </div>
  );
}

// Revalidate (ambil ulang data dari server) setiap 60 detik
export const revalidate = 60;
