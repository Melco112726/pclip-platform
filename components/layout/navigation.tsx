"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/routes";

function NavigationLinks({ pathname }: { pathname: string }) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return (
    <ul className="grid gap-1 md:flex md:items-center md:gap-6" aria-label="站点栏目">
      {navigation.map(({ href, label }) => {
        const isDatasetAlias =
          href === "/resources/" &&
          (path.startsWith("/resources/") ||
            path.startsWith("/metrics/") ||
            path.startsWith("/evaluation/") ||
            path.startsWith("/cases/"));
        const isTeamAlias =
          href === "/team/" && (path.startsWith("/team/") || path.startsWith("/about/"));
        const isSection =
          href !== "/" && (path.startsWith(href) || isDatasetAlias || isTeamAlias);

        return (
          <li key={href}>
            <Link
              href={href}
              className="nav-link"
              aria-current={path === href ? "page" : isSection ? "location" : undefined}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Navigation() {
  const pathname = usePathname();
  return (
    <>
      <nav className="hidden md:block" aria-label="主导航">
        <NavigationLinks pathname={pathname} />
      </nav>
      <details key={pathname} className="relative md:hidden">
        <summary className="flex min-h-11 shrink-0 cursor-pointer list-none items-center px-2 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
          菜单
        </summary>
        <nav
          className="absolute right-0 z-20 mt-1 w-40 rounded-md border border-rule bg-white p-2 shadow-sm"
          aria-label="主导航"
        >
          <NavigationLinks pathname={pathname} />
        </nav>
      </details>
    </>
  );
}
