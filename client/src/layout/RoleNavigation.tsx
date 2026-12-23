"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useMemo,
  type ComponentProps,
  type ReactNode,
} from "react";

const RoleBasePathContext = createContext("");

export function RoleNavigationProvider({
  basePath,
  children,
}: {
  basePath: string;
  children: ReactNode;
}) {
  return (
    <RoleBasePathContext.Provider value={basePath}>
      {children}
    </RoleBasePathContext.Provider>
  );
}

function withRoleBasePath(basePath: string, href: string): string {
  return href.startsWith("/") && !href.startsWith("//")
    ? basePath + (basePath && href === "/" ? "" : href)
    : href;
}

export function useRoleRouter() {
  const router = useRouter();
  const basePath = useContext(RoleBasePathContext);

  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) =>
        router.push(withRoleBasePath(basePath, href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) =>
        router.replace(withRoleBasePath(basePath, href), options),
    }),
    [basePath, router],
  );
}

export function useRolePathname(): string {
  const pathname = usePathname();
  const basePath = useContext(RoleBasePathContext);
  return basePath &&
    (pathname === basePath || pathname.startsWith(basePath + "/"))
    ? pathname.slice(basePath.length) || "/"
    : pathname;
}

export function RoleLink({
  href,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const basePath = useContext(RoleBasePathContext);
  return <NextLink {...props} href={withRoleBasePath(basePath, href)} />;
}
