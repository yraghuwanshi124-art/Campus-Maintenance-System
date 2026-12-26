"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

const NAV_STATE_KEY = "__campusfix_nav_state__";

export function useNavigate() {
  const router = useRouter();

  return (to, options = {}) => {
    if (typeof to === "number") {
      if (to === -1) router.back();
      return;
    }

    if (typeof window !== "undefined") {
      if (options?.state !== undefined) {
        try {
          sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify(options.state));
        } catch {
          // ignore storage errors
        }
      } else {
        try {
          sessionStorage.removeItem(NAV_STATE_KEY);
        } catch {
          // ignore storage errors
        }
      }
    }

    if (options?.replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  };
}

export function useLocation() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const searchString = searchParams ? searchParams.toString() : "";

  const state = useMemo(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = sessionStorage.getItem(NAV_STATE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [pathname, searchString]);

  return {
    pathname,
    search: searchString ? `?${searchString}` : "",
    state,
  };
}

export function NavLink({ to, end = false, className, children, ...rest }) {
  const pathname = usePathname() || "/";

  const isActive = end
    ? pathname === to
    : pathname === to || (to !== "/" && pathname.startsWith(`${to}/`));

  const computedClassName =
    typeof className === "function"
      ? className({ isActive })
      : className;

  const computedChildren =
    typeof children === "function"
      ? children({ isActive })
      : children;

  return (
    <Link href={to} className={computedClassName} {...rest}>
      {computedChildren}
    </Link>
  );
}
export function Navigate({ to, replace = true }) {
  const router = useRouter();

  useEffect(() => {
    if (replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  }, [router, to, replace]);

  return null;
}
