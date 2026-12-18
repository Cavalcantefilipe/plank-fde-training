export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground">
          <span className="font-semibold text-foreground">WorkBot.</span> Um
          fluxo de cada vez.
        </p>
        <nav
          aria-label="Sobre o projeto"
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          <a
            href="https://github.com/Cavalcantefilipe/plank-fde-training"
            className="inline-flex min-h-11 items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Projeto no GitHub
          </a>
          <a
            href="https://joinplank.com/ai-fde-course"
            className="inline-flex min-h-11 items-center rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Sobre o curso
          </a>
        </nav>
      </div>
    </footer>
  );
}
