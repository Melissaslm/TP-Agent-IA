"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CounterPage() {
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function call(path: string, method: "GET" | "POST") {
    try {
      const res = await fetch(path, { method });
      if (!res.ok) throw new Error("Erreur " + res.status);
      const data = await res.json();
      setCount(data.value);
      setError(null);
    } catch {
      setError("Impossible de joindre le backend FastAPI.");
    }
  }

  useEffect(() => {
    call("/api/counter", "GET");
  }, []);

  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Compteur</CardTitle>
        <CardDescription>Frontend, BFF Next.js, puis FastAPI.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-5xl font-bold">{count ?? "..."}</p>
        <div className="flex gap-2">
          <Button onClick={() => call("/api/counter/decrement", "POST")}>−</Button>
          <Button onClick={() => call("/api/counter/increment", "POST")}>+</Button>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}