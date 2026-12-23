"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRecord } from "@/lib/store";
import { Icon } from "./icons";

const PAGES = [
  ["/", "Map", "map"], ["/today/", "Trends", "chart"], ["/forecast/", "Forecast", "compass"], ["/record/", "My record", "list"], ["/sources/", "Sources", "library"],
] as const;

export function SaveStatus({ className = "", live = true }: { className?: string; live?: boolean }) {
  const { status } = useRecord();
  const alert = status.kind === "stopped" || status.kind === "unsaved";
  return (
    <p role={live ? "status" : undefined} className={`text-sm leading-5 ${alert ? "text-bad" : "text-mute"} ${className}`}>
      {status.text}
      {(alert || status.kind === "device") && <>{alert ? " " : ". "}<Link className="link text-inherit!" href="/record/#saving">{alert ? "Fix it" : "Back it up"}</Link></>}
    </p>
  );
}

export function Nav() {
  const path = usePathname();
  const active = (href: string) => (href === "/" ? path === "/" || path.startsWith("/day/") : path.startsWith(href.slice(0, -1)));
  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-side px-3 py-6 lg:flex">
        <Link href="/" className="px-3 text-[1.0625rem] font-semibold leading-6">Search expert roadmap</Link>
        <nav aria-label="Main" className="mt-6 grid gap-0.5">
          {PAGES.map(([href, label, icon]) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
              className="flex h-9 items-center gap-2.5 rounded-lg px-3 text-[.9375rem] text-second transition-colors hover:bg-raised aria-[current]:bg-raised aria-[current]:font-medium aria-[current]:text-ink">
              <Icon name={icon} className="shrink-0" />{label}
            </Link>
          ))}
        </nav>
        <SaveStatus className="mt-auto px-3" />
      </aside>
      <nav aria-label="Main" className="bar fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 px-1 pb-[env(safe-area-inset-bottom)] lg:hidden">
        {PAGES.map(([href, label, icon]) => (
          <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
            className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-center text-xs font-medium [overflow-wrap:anywhere] text-second aria-[current]:text-ink aria-[current]:font-semibold">
            <Icon name={icon} size={20} stroke={active(href) ? 2 : 1.5} />{label}
          </Link>
        ))}
      </nav>
    </>
  );
}
