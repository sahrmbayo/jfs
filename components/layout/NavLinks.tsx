"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";

type Props = {
  items: NavItem[];
  orientation: "horizontal" | "vertical";
  onNavigate?: () => void;
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Nav link list with aria-current on the active page. Client-only for usePathname. */
export function NavLinks({ items, orientation, onNavigate }: Props) {
  const pathname = usePathname();
  const vertical = orientation === "vertical";

  return (
    <ul className={vertical ? "flex flex-col" : "flex items-center gap-1"}>
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={
                vertical
                  ? `block border-b border-ink-200 px-4 py-4 text-lg font-medium ${active ? "bg-primary-50 text-primary-800" : "text-ink-900"}`
                  : `rounded-md px-3 py-2 text-sm font-medium hover:bg-primary-50 ${active ? "text-primary-800 underline decoration-2 underline-offset-8" : "text-ink-700"}`
              }
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
