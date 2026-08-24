"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-accent">Xatolik</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Nimadir noto&apos;g&apos;ri ketdi
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        Sahifani yuklashda xatolik yuz berdi. Qayta urinib ko&apos;ring yoki bosh sahifaga qayting.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button onClick={reset}>Qayta urinish</Button>
        <Button href="/" variant="secondary">
          Bosh sahifaga qaytish
        </Button>
      </div>
    </Container>
  );
}
