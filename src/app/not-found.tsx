import Link from "next/link";
import { ArrowLeft, Unplug } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <span className="mb-8 flex size-16 items-center justify-center rounded-2xl bg-emerald-950 text-lime-300">
        <Unplug className="size-7" aria-hidden="true" />
      </span>
      <p className="font-mono text-sm tracking-widest text-emerald-800">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">
        Esse caminho ainda não existe.
      </h1>
      <p className="mt-4 max-w-md leading-7 text-muted-foreground">
        A página que você procura não foi encontrada. Volte ao início para
        continuar no seu fluxo.
      </p>
      <Button asChild className="mt-8 h-12 rounded-xl px-5">
        <Link href="/">
          <ArrowLeft aria-hidden="true" /> Voltar ao WorkBot
        </Link>
      </Button>
    </main>
  );
}
