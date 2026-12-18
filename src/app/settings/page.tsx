import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Settings2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Configurações",
  description: "Confira o ambiente e a versão publicada do WorkBot.",
  robots: { index: false, follow: true },
};

export default function SettingsPage() {
  const { environment, commit } = config;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-16">
      <Button asChild variant="ghost" className="mb-10 -ml-2 h-11">
        <Link href="/">
          <ArrowLeft aria-hidden="true" />
          Voltar ao WorkBot
        </Link>
      </Button>

      <div className="mb-8">
        <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border bg-white">
          <Settings2 className="size-5" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Configurações
        </h1>
        <p className="mt-3 text-muted-foreground">
          Confira o ambiente e a versão desta publicação.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informações da publicação</CardTitle>
          <CardDescription>
            A mesma versão está disponível na verificação de saúde.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="divide-y">
            <div className="flex items-center justify-between gap-4 py-5">
              <dt className="text-sm text-muted-foreground">Ambiente</dt>
              <dd>
                <Badge variant="secondary">{environment}</Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-5">
              <dt className="text-sm text-muted-foreground">Commit</dt>
              <dd>
                <code className="rounded-md bg-muted px-2.5 py-1.5 text-sm">
                  {commit}
                </code>
              </dd>
            </div>
          </dl>
          <Button asChild variant="outline" className="mt-5 h-11">
            <a href="/api/health">Verificar saúde</a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
