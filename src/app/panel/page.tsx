"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Smartphone,
  Trash2,
  User,
  Wand2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FormError } from "@/components/auth-card";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { generatePassword, passwordStrength } from "@/lib/password";

type PasswordItem = {
  id: string;
  title: string;
  username: string;
  password: string;
  url: string;
  category: string;
  strength: string;
  lastModified: string;
};

type FormState = {
  title: string;
  username: string;
  password: string;
  url: string;
  category: string;
};

const CATEGORIES = ["personal", "work", "finance", "device"] as const;

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  personal: User,
  work: Globe,
  finance: CreditCard,
  device: Smartphone,
};

const STRENGTH_STYLES: Record<string, string> = {
  strong: "bg-emerald-500/15 text-emerald-400",
  medium: "bg-amber-500/15 text-amber-400",
  weak: "bg-red-500/15 text-red-400",
};

const EMPTY_FORM: FormState = {
  title: "",
  username: "",
  password: "",
  url: "",
  category: "personal",
};

function StrengthBadge({ strength }: { strength: string }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-xs font-medium capitalize",
        STRENGTH_STYLES[strength] ?? "bg-muted text-muted-foreground"
      )}
    >
      {strength}
    </span>
  );
}

export default function PanelPage() {
  const [passwords, setPasswords] = useState<PasswordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [dialog, setDialog] = useState<{ id?: string; form: FormState } | null>(null);

  const fetchPasswords = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch("/api/passwords", { credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Failed to load passwords");
      setPasswords(data.passwords || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load passwords");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPasswords();
  }, [fetchPasswords]);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" }).catch(() => null);
    window.location.href = "/login";
  };

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1500);
    } catch {
      setError("Could not copy to the clipboard");
    }
  };

  const handleDelete = async (item: PasswordItem) => {
    if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/passwords?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.error || "Failed to delete password");
      return;
    }
    setPasswords((prev) => prev.filter((p) => p.id !== item.id));
  };

  const term = searchTerm.toLowerCase();
  const filtered = passwords.filter(
    (p) =>
      (selectedCategory === "all" || p.category === selectedCategory) &&
      (p.title.toLowerCase().includes(term) ||
        p.username.toLowerCase().includes(term) ||
        p.url.toLowerCase().includes(term))
  );

  const stats = [
    { label: "Total", value: passwords.length, className: "text-foreground" },
    {
      label: "Strong",
      value: passwords.filter((p) => p.strength === "strong").length,
      className: "text-emerald-400",
    },
    {
      label: "Weak",
      value: passwords.filter((p) => p.strength === "weak").length,
      className: "text-red-400",
    },
    {
      label: "Updated in 30 days",
      value: passwords.filter(
        (p) => new Date(p.lastModified).getTime() > Date.now() - 30 * 864e5
      ).length,
      className: "text-amber-400",
    },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo href="/panel" />
          <Button variant="ghost" onClick={handleLogout}>
            <LogOut />
            <span className="hidden sm:inline">Log out</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:py-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={cn("mt-1 text-2xl font-semibold", s.className)}>
                {loading ? "–" : s.value}
              </p>
            </div>
          ))}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <AlertTriangle className="size-4 shrink-0" />
            <span className="flex-1">{error}</span>
            <Button size="sm" variant="ghost" onClick={fetchPasswords}>
              Retry
            </Button>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by title, username or website"
              aria-label="Search passwords"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button className="h-10" onClick={() => setDialog({ form: EMPTY_FORM })}>
            <Plus />
            Add password
          </Button>
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {["all", ...CATEGORIES].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              aria-pressed={selectedCategory === c}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-sm capitalize transition-colors",
                selectedCategory === c
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-muted-foreground">
            <Loader2 className="size-6 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed px-6 py-16 text-center">
            <KeyRound className="mx-auto size-10 text-muted-foreground" />
            <p className="mt-4 font-medium">
              {passwords.length === 0 ? "Your vault is empty" : "No matches"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {passwords.length === 0
                ? "Add your first password to get started."
                : "Try a different search or category."}
            </p>
            {passwords.length === 0 && (
              <Button className="mt-6" onClick={() => setDialog({ form: EMPTY_FORM })}>
                <Plus />
                Add password
              </Button>
            )}
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filtered.map((item) => {
              const Icon = CATEGORY_ICONS[item.category] ?? KeyRound;
              const shown = visible[item.id];
              return (
                <li key={item.id} className="flex min-w-0 flex-col rounded-xl border bg-card p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-5 text-muted-foreground" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-medium">{item.title}</h3>
                        <StrengthBadge strength={item.strength} />
                      </div>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex max-w-full items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                        >
                          <span className="truncate">{item.url.replace(/^https?:\/\//, "")}</span>
                          <ExternalLink className="size-3 shrink-0" />
                        </a>
                      ) : (
                        <p className="text-xs text-muted-foreground capitalize">{item.category}</p>
                      )}
                    </div>
                    <div className="flex shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${item.title}`}
                        onClick={() =>
                          setDialog({
                            id: item.id,
                            form: {
                              title: item.title,
                              username: item.username,
                              password: item.password,
                              url: item.url,
                              category: item.category,
                            },
                          })
                        }
                      >
                        <Pencil />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${item.title}`}
                        className="hover:text-destructive"
                        onClick={() => handleDelete(item)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex items-center gap-2 rounded-lg bg-muted/50 py-1 pr-1 pl-3">
                      <dt className="sr-only">Username</dt>
                      <dd className="min-w-0 flex-1 truncate">
                        {item.username || <span className="text-muted-foreground">No username</span>}
                      </dd>
                      {item.username && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8"
                          aria-label="Copy username"
                          onClick={() => copy(`${item.id}-user`, item.username)}
                        >
                          {copied === `${item.id}-user` ? <Check className="text-primary" /> : <Copy />}
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-muted/50 py-1 pr-1 pl-3">
                      <dt className="sr-only">Password</dt>
                      <dd className="min-w-0 flex-1 truncate font-mono">
                        {shown ? item.password : "••••••••••••"}
                      </dd>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        aria-label={shown ? "Hide password" : "Show password"}
                        onClick={() => setVisible((v) => ({ ...v, [item.id]: !v[item.id] }))}
                      >
                        {shown ? <EyeOff /> : <Eye />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        aria-label="Copy password"
                        onClick={() => copy(`${item.id}-pass`, item.password)}
                      >
                        {copied === `${item.id}-pass` ? <Check className="text-primary" /> : <Copy />}
                      </Button>
                    </div>
                  </dl>

                  <p className="mt-3 text-xs text-muted-foreground">
                    Updated {new Date(item.lastModified).toLocaleDateString()}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-4 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          Passwords are encrypted before they are stored.
        </div>
      </footer>

      {dialog && (
        <PasswordDialog
          id={dialog.id}
          initial={dialog.form}
          onClose={() => setDialog(null)}
          onSaved={() => {
            setDialog(null);
            fetchPasswords();
          }}
        />
      )}
    </div>
  );
}

function PasswordDialog({
  id,
  initial,
  onClose,
  onSaved,
}: {
  id?: string;
  initial: FormState;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState(initial);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const isEdit = Boolean(id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/passwords", {
        method: isEdit ? "PUT" : "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isEdit ? { id, ...form } : form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Failed to save password");
      }
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border bg-card shadow-2xl sm:max-w-lg sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 id="dialog-title" className="font-semibold">
            {isEdit ? "Edit password" : "Add password"}
          </h2>
          <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}>
            <X />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <Field label="Title" htmlFor="title">
            <Input id="title" value={form.title} onChange={set("title")} placeholder="e.g. Gmail" required autoFocus />
          </Field>
          <Field label="Username or email" htmlFor="username">
            <Input id="username" value={form.username} onChange={set("username")} autoComplete="off" />
          </Field>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setForm((f) => ({ ...f, password: generatePassword() }));
                  setShowPassword(true);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <Wand2 className="size-3.5" />
                Generate
              </button>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={set("password")}
                autoComplete="new-password"
                className="pr-10 font-mono"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {form.password && (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                Strength <StrengthBadge strength={passwordStrength(form.password)} />
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Website" htmlFor="url">
              <Input id="url" type="url" value={form.url} onChange={set("url")} placeholder="https://" />
            </Field>
            <Field label="Category" htmlFor="category">
              <select
                id="category"
                value={form.category}
                onChange={set("category")}
                className="h-10 w-full rounded-md border border-input bg-input/30 px-3 text-base capitalize outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 md:text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="bg-card">
                    {c}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <FormError message={error} />

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" className="h-10" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="h-10" disabled={submitting}>
              {submitting && <Loader2 className="animate-spin" />}
              {isEdit ? "Save changes" : "Add password"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
