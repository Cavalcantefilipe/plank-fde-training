import Link from "next/link";
import { Settings2, Workflow } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-950 text-lime-300">
            <Workflow className="size-5" aria-hidden="true" />
          </span>
          <span className="text-xl">
            WorkBot<span className="text-emerald-700">.</span>
          </span>
        </Link>
        <nav aria-label="Navegação principal">
          <Link
            href="/settings"
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Settings2 className="size-4" aria-hidden="true" />
            Configurações
          </Link>
        </nav>
      </div>
    </header>
  );
}
