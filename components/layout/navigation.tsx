"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/routes";

function NavigationLinks({ pathname }: { pathname: string }) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return (
    <ul className="grid gap-1 lg:flex lg:items-center lg:gap-1" aria-label="站点栏目">
      {navigation.map(({ href, label }) => {
        const section =
          href !== "/" && (path.startsWith(href) || (href === "/evaluation/" && path === "/cases/"));
        return (
          <li key={href}>
            <Link
              href={href}
              className="nav-link"
              aria-current={path === href ? "page" : section ? "location" : undefined}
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
      <nav className="hidden lg:block" aria-label="主导航">
        <NavigationLinks pathname={pathname} />
      </nav>
      <details key={pathname} className="relative lg:hidden">
        <summary className="nav-link cursor-pointer list-none rounded-full border border-[#fff4e0]/15 bg-[#fff8ec]/8 px-3.5 py-1.5 text-xs font-semibold text-[#faf3e3]">
          导航
        </summary>
        <nav
          className="absolute right-0 z-20 mt-2 w-44 rounded-2xl border border-[#fff4e0]/15 bg-[#1d1714]/95 p-2 shadow-2xl backdrop-blur-xl"
          aria-label="主导航"
        >
          <NavigationLinks pathname={pathname} />
        </nav>
      </details>
    </>
  );
}
