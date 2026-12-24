"use client";

import { MotionConfig, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Respeita "reduzir movimento" do sistema em todo o site. */
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Liga uma animação só enquanto o bloco está na tela e a aba está aberta.
 * Com "reduzir movimento", nunca liga.
 */
export function useLive<T extends Element>(margin = "-10% 0px") {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { margin: margin as never });
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const on = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);
  return { ref, live: seen && visible && !reduce, seen, reduce: !!reduce };
}

/** Repete a cada `ms` enquanto `on` for verdadeiro. */
export function useTick(on: boolean, ms: number, fn: () => void) {
  const saved = useRef(fn);
  saved.current = fn;
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => saved.current(), ms);
    return () => clearInterval(id);
  }, [on, ms]);
}

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
