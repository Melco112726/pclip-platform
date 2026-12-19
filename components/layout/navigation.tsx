"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { kindergarten, labName, navigation, testSet } from "@/lib/routes";

function currentSection(path: string) {
  if (path === "/about/") return "团队";
  if (path === "/privacy/") return "隐私政策";
  if (/^\/(resources|metrics|evaluation|cases)\//.test(path)) return testSet.label;
  return navigation.find((item) =>
    "children" in item ? path.startsWith(kindergarten.href) : item.href === path,
  )?.label;
}

function InkStrokes() {
  return (
    <>
      <path d="M2 5 Q17 1 37 4 T86 3" strokeWidth="2.6" />
      <path d="M10 8 Q20 5 40 7 T78 7" strokeWidth="1.35" pathLength="1" />
    </>
  );
}

// The static mark is available before hydration and stays under the current page.
function WordWave() {
  return (
    <svg className="word-wave" aria-hidden viewBox="0 0 88 10" preserveAspectRatio="none">
      <InkStrokes />
    </svg>
  );
}

// One shared underline slides between text boxes, even when the labels change at tablet widths.
function MenuWave({ target }: { target?: string }) {
  const wave = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = wave.current!;
    const nav = svg.parentElement!;
    const word = nav.querySelector<HTMLElement>("[data-wave] .nav-word");
    if (!word) {
      svg.removeAttribute("style");
      return;
    }
    const position = () => {
      const box = word.getBoundingClientRect();
      if (!box.width) return;
      const x = box.left - nav.getBoundingClientRect().left + box.width / 2;
      svg.style.setProperty("--center", x + "px");
      svg.style.setProperty("--word", box.width + "px");
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    observer.observe(word);
    return () => observer.disconnect();
  }, [target]);
  return (
    <svg ref={wave} className="menu-wave" aria-hidden viewBox="0 0 88 10" preserveAspectRatio="none">
      <InkStrokes key={target} />
    </svg>
  );
}

function SiteMenu({ path }: { path: string }) {
  const current = currentSection(path);
  const section = navigation.find((item) => item.label === current);
  const mobileLabel = section && "short" in section ? section.short : current;
  const [preview, setPreview] = useState<string>();
  const [expanded, setExpanded] = useState(false);
  const [apps, setApps] = useState<"hover" | "open" | null>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const submenu = useRef<HTMLUListElement>(null);
  const target = preview ?? current;

  function close() {
    setExpanded(false);
    setApps(null);
    setPreview(undefined);
  }

  useEffect(() => {
    const compact = window.matchMedia("(width < 751px)");
    compact.addEventListener("change", close);
    return () => compact.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    function outside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (apps) {
        setApps(null);
        trigger.current?.focus();
      } else if (expanded) {
        close();
        toggle.current?.focus();
      }
      setPreview(undefined);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [apps, expanded]);

  return (
    <nav className="primary-nav" aria-label="主导航" ref={nav}>
      <button
        className="nav-toggle"
        ref={toggle}
        aria-controls="site-links"
        aria-expanded={expanded}
        onClick={() => (expanded ? close() : setExpanded(true))}
      >
        <span className="mobile-section">
          {mobileLabel}
          <svg className="mobile-wave" viewBox="0 0 88 10" preserveAspectRatio="none" aria-hidden>
            <InkStrokes />
          </svg>
        </span>
        <span>{expanded ? <>收起<X aria-hidden /></> : <>全部栏目<Menu aria-hidden /></>}</span>
      </button>
      <ul
        id="site-links"
        className="site-links"
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !toggle.current?.offsetWidth) {
            setPreview(undefined);
            setApps(null);
          }
        }}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) close();
        }}
      >
        {navigation.map((item) => {
          const group = "children" in item;
          const active = item.label === current;
          return (
            <li
              key={item.label}
              data-wave={target === item.label || undefined}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse" || toggle.current?.offsetWidth) return;
                setPreview(item.label);
                setApps(group ? "hover" : null);
              }}
              onFocus={() => {
                setPreview(item.label);
                if (!group) setApps(null);
              }}
            >
              {group ? (
                <>
                  <button
                    className="nav-link"
                    ref={trigger}
                    aria-expanded={!!apps}
                    aria-controls="application-links"
                    aria-current={active ? "location" : undefined}
                    onClick={() => setApps(apps === "open" ? null : "open")}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        setApps("open");
                        requestAnimationFrame(() => submenu.current?.querySelector("a")?.focus());
                      }
                    }}
                  >
                    <span className="nav-word">{item.label}<WordWave /></span>
                    <ChevronDown aria-hidden />
                  </button>
                  <ul id="application-links" className="application-links" ref={submenu} hidden={!apps}>
                    {item.children.map(({ label, href }) => (
                      <li key={href}>
                        <Link href={href} aria-current={path === href ? "page" : undefined}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="nav-link"
                  aria-label={"short" in item ? item.label : undefined}
                  aria-current={active ? (item.href === path ? "page" : "location") : undefined}
                >
                  <span className="nav-word">
                    {"short" in item ? (
                      <>
                        <span className="nav-full">{item.label}</span>
                        <span className="nav-short">{item.short}</span>
                      </>
                    ) : item.label}
                    <WordWave />
                  </span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      <MenuWave target={target} />
    </nav>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const path = pathname.endsWith("/") ? pathname : pathname + "/";
  return (
    <>
      <div className="mast-links">
        <Link href="/team/">{labName}</Link>
        <Link href="/team/#join">加入我们</Link>
      </div>
      <SiteMenu key={path} path={path} />
    </>
  );
}
