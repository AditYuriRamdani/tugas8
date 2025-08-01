"use client";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LogOut } from "lucide-react";

export default function DashboardPage() {
  const { data: session, status } = useSession({ required: true });
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmitArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("Memproses...");
    const res = await fetch("/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setIsLoading(false);
    if (res.ok) {
      setMessage(
        "Artikel berhasil dipublikasikan! Refresh halaman utama untuk melihatnya."
      );
      setTitle("");
      setContent("");
    } else {
      setMessage("Gagal mempublikasikan artikel.");
    }
  };

  if (status === "loading") return <p className="text-center p-8">Memuat...</p>;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Penulis</h1>
          <p className="text-muted-foreground">
            Selamat datang kembali, {session.user?.name}!
          </p>
        </div>
        <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
          <LogOut className="mr-2 h-4 w-4" /> Sign Out
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Buat Artikel Baru</CardTitle>
          <CardDescription>
            Bagikan pemikiran Anda dengan dunia.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitArticle} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Judul Artikel</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">Isi Konten</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={8}
              />
            </div>
            <div className="flex items-center">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Memproses..." : "Publikasikan"}
              </Button>
              {message && (
                <p className="ml-4 text-sm text-muted-foreground">{message}</p>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
