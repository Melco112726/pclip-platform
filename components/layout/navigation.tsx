"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { labName, navigation } from "@/lib/routes";

function SiteLinks({ pathname }: { pathname: string }) {
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return (
    <ul>
      {navigation.map(({ href, label }) => {
        const section =
          (href !== "/" && path.startsWith(href)) ||
          (href === "/resources/" && /^\/(metrics|evaluation|cases)\//.test(path)) ||
          (href === "/team/" && path.startsWith("/about/"));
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
  const flyout = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const menu = flyout.current!;
    const outside = (event: Event) => {
      if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    const key = (event: KeyboardEvent) => {
      if (menu.open && event.key === "Escape") {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <>
      <div className="desktop-nav">
        <div className="mast-links">
          <Link href="/team/">{labName}</Link>
          <Link href="/team/#join">加入我们</Link>
        </div>
        <nav aria-label="主导航">
          <SiteLinks pathname={pathname} />
        </nav>
      </div>
      <details className="mobile-nav" ref={flyout}>
        <summary aria-label="菜单">
          <Menu aria-hidden />
          <X aria-hidden />
        </summary>
        <nav
          aria-label="主导航"
          onClick={(e) => {
            if ((e.target as Element).closest("a") && flyout.current) flyout.current.open = false;
          }}
        >
          <SiteLinks pathname={pathname} />
          <div className="mast-links">
            <Link href="/team/#join">加入我们</Link>
            <Link href="/privacy/">隐私政策</Link>
          </div>
        </nav>
      </details>
    </>
  );
}
