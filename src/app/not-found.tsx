import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Sahifa topilmadi</h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        Siz qidirayotgan sahifa mavjud emas yoki ko&apos;chirilgan bo&apos;lishi mumkin.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button href="/">Bosh sahifaga qaytish</Button>
        <Button href="/contact" variant="secondary">
          Bog&apos;lanish
        </Button>
      </div>
    </Container>
  );
}
