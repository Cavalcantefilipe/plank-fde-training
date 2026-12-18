import Link from "next/link";
import { Activity, ArrowRight, Settings2, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-16 sm:py-24">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <section aria-labelledby="welcome-title">
          <p className="mb-7 flex items-center gap-2.5 font-mono text-xs font-medium tracking-widest text-emerald-800 uppercase">
            <span
              className="size-1.5 rounded-full bg-emerald-700"
              aria-hidden="true"
            />
            Seu próximo fluxo começa aqui
          </p>
          <h1
            id="welcome-title"
            className="max-w-xl text-5xl leading-[1.08] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-7xl"
          >
            Menos tarefas soltas.
            <br />
            <span className="text-emerald-800">Mais trabalho em fluxo.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-8 text-muted-foreground">
            WorkBot é o ponto de partida para conectar processos e automatizar
            rotinas da sua equipe. Uma plataforma em construção, um fluxo de
            cada vez.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-xl bg-emerald-950 px-5 text-white hover:bg-emerald-900"
            >
              <Link href="/settings">
                Abrir configurações <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-xl px-5">
              <a href="/api/health">
                <Activity aria-hidden="true" /> Verificar saúde
              </a>
            </Button>
          </div>
        </section>

        <Card className="overflow-hidden rounded-3xl border-emerald-950/10 bg-[#f4f6ef] py-0 shadow-none">
          <CardContent className="p-6 sm:p-9">
            <div className="mb-10 flex items-center justify-between">
              <span className="font-mono text-xs tracking-widest text-emerald-950/60 uppercase">
                Seu espaço de trabalho
              </span>
              <Workflow
                className="size-5 text-emerald-800"
                aria-hidden="true"
              />
            </div>
            <div
              className="mb-8 flex h-28 items-center justify-center gap-3"
              aria-hidden="true"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl border border-emerald-950/10 bg-white text-emerald-900">
                <Settings2 className="size-6" />
              </span>
              <span className="h-px w-6 bg-emerald-900/25" />
              <span className="flex size-20 items-center justify-center rounded-3xl bg-emerald-950 text-lime-300">
                <Workflow className="size-9" />
              </span>
              <span className="h-px w-6 bg-emerald-900/25" />
              <span className="flex size-14 items-center justify-center rounded-2xl border border-emerald-950/10 bg-white text-emerald-900">
                <Activity className="size-6" />
              </span>
            </div>
            <h2 className="text-2xl leading-tight font-semibold tracking-tight text-emerald-950">
              Uma base simples.
              <br />
              Espaço para evoluir.
            </h2>
            <p className="mt-3 text-sm leading-6 text-emerald-950/65">
              Comece conhecendo o ambiente e a versão que está no ar.
            </p>
            <div className="mt-8 divide-y divide-emerald-950/10 border-t border-emerald-950/10">
              <Link
                href="/settings"
                className="group flex min-h-16 items-center justify-between gap-4 rounded-sm text-sm font-medium text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Ambiente e versão{" "}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="/api/health"
                className="group flex min-h-16 items-center justify-between gap-4 rounded-sm text-sm font-medium text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Saúde da aplicação{" "}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
