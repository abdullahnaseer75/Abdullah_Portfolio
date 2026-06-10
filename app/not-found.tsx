import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { InteractiveButton } from "@/components/motion";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-20">
      <Container className="text-center">
        <p className="text-sm font-medium tracking-widest uppercase text-primary">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <InteractiveButton asChild className="mt-8" magnetic>
          <Link href="/">Back to Home</Link>
        </InteractiveButton>
      </Container>
    </section>
  );
}
