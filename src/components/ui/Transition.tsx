"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

const TransitionContext = createContext<(href: string) => void>(() => {});

/** Navega com o "iris wipe" dos desenhos antigos. */
export const useIrisNavigate = () => useContext(TransitionContext);

export default function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [closed, setClosed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = useCallback(
    (href: string) => {
      clearTimeout(timer.current);
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      setClosed(true);
      timer.current = setTimeout(() => {
        router.push(href);
        // rede de segurança: nunca deixa a tela preta presa
        timer.current = setTimeout(() => setClosed(false), 2500);
      }, 450);
    },
    [router],
  );

  useEffect(() => {
    clearTimeout(timer.current);
    const open = setTimeout(() => setClosed(false), 80);
    return () => clearTimeout(open);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div className={`iris ${closed ? "is-closed" : ""}`} aria-hidden="true" />
    </TransitionContext.Provider>
  );
}
