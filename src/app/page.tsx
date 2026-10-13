import Link from "next/link";
import { Github, KeyRound, Lock, ShieldCheck, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const REPO_URL = "https://github.com/7sky-dev/PASSWORD_MANAGER";

const features = [
  {
    icon: Lock,
    title: "Encrypted at rest",
    description:
      "Every saved password is AES-encrypted on the server before it ever touches the database.",
  },
  {
    icon: ShieldCheck,
    title: "Secure sessions",
    description:
      "Account passwords are hashed with bcrypt, and sessions live in an httpOnly, same-site cookie.",
  },
  {
    icon: Wand2,
    title: "Strong by default",
    description:
      "Generate random passwords in one click and see a strength rating for every entry.",
  },
];

const preview = [
  { name: "Work account", user: "john.doe@company.com", strength: "Strong" },
  { name: "Personal email", user: "personal@gmail.com", strength: "Strong" },
  { name: "GitHub", user: "developer", strength: "Medium" },
];

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" aria-label="Source code on GitHub">
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                <Github />
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">Sign in</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 text-center sm:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground">
            <KeyRound className="size-3.5 text-primary" />
            Self-hosted and open source
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            All your passwords, <span className="text-primary">one secure vault</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Store, generate and organise your credentials with encryption at
            rest. Simple enough for every day, built on tools you can audit.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11">
              <Link href="/signup">Get started</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11">
              <Link href="/login">I already have an account</Link>
            </Button>
          </div>

          <div className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-xl border bg-card text-left shadow-2xl shadow-primary/5">
            <div className="flex items-center justify-between border-b px-4 py-3 sm:px-6">
              <span className="text-sm font-medium">Your vault</span>
              <span className="text-xs text-muted-foreground">3 items</span>
            </div>
            <ul className="divide-y">
              {preview.map((item) => (
                <li key={item.name} className="flex items-center gap-3 px-4 py-4 sm:px-6">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Lock className="size-4 text-muted-foreground" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.user}</p>
                  </div>
                  <span className="hidden font-mono text-sm tracking-widest text-muted-foreground sm:inline">
                    ••••••••••
                  </span>
                  <span
                    className={
                      item.strength === "Strong"
                        ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-400"
                        : "rounded-full bg-amber-500/15 px-2 py-0.5 text-xs text-amber-400"
                    }
                  >
                    {item.strength}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t bg-card/40">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="size-5" />
                </span>
                <h2 className="mt-4 font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Password Manager</p>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            View source on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
