"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/routes";

function NavigationLinks({ pathname }: { pathname: string }) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return (
    <ul className="grid gap-1 lg:flex" aria-label="站点栏目">
      {navigation.map(({ href, label }) => {
        const section = href !== "/" && (path.startsWith(href) || (href === "/evaluation/" && path === "/cases/"));
        return (
          <li key={href}>
            <Link href={href} className="nav-link" aria-current={path === href ? "page" : section ? "location" : undefined}>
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
      <nav className="hidden lg:block" aria-label="主导航">
        <NavigationLinks pathname={pathname} />
      </nav>
      <details key={pathname} className="relative lg:hidden">
        <summary className="nav-link text-sm font-semibold">导航</summary>
        <nav className="absolute right-0 z-10 mt-2 w-40 rounded-panel border border-rule bg-panel p-2 shadow-sm" aria-label="主导航">
          <NavigationLinks pathname={pathname} />
        </nav>
      </details>
    </>
  );
}
