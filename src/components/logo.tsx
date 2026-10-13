import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-semibold">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
        <ShieldCheck className="size-5" />
      </span>
      <span>Password Manager</span>
    </Link>
  );
}
