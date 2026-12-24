"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { LINKS, NAV } from "./content";
import { Icon } from "./icon";
import { ease } from "./motion";
import { ButtonLink, Logo } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Marca no menu a seção que está na tela.
  useEffect(() => {
    const els = NAV.map((n) => document.querySelector(n.href)).filter((e): e is Element => !!e);
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setActive(`#${e.target.id}`);
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
    <header className={cn("sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
      scrolled || open ? "border-b border-line/70 bg-app/85 backdrop-blur-xl" : "border-b border-transparent")}>
      <div className="wrap flex h-[72px] items-center gap-6">
        <a href="#topo" aria-label="EvooPay, voltar ao início" className="shrink-0"><Logo /></a>
        <nav aria-label="Seções" className="ml-4 hidden flex-1 items-center gap-1 desk:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? "true" : undefined}
              className={cn("relative rounded-full px-3 py-2 type-small-m transition-colors", active === n.href ? "text-t1" : "text-t2 hover:text-t1")}>
              {active === n.href && <motion.span layoutId="nav-pill" transition={{ duration: 0.35, ease }} className="absolute inset-0 -z-10 rounded-full bg-subtle" />}
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ButtonLink href={LINKS.login} variant="ghost" className="max-sm:hidden">Entrar</ButtonLink>
          <ButtonLink href={LINKS.register} className="max-sm:h-10 max-sm:px-4">Criar conta</ButtonLink>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu-celular" aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-11 place-items-center rounded-full text-t1 hover:bg-subtle desk:hidden">
            <Icon name={open ? "x" : "menu"} size={22} />
          </button>
        </div>
      </div>
    </header>
    {/* Fora do header: o desfoque do header viraria a referência do "fixed" e cortaria o menu. */}
    <AnimatePresence>
        {open && (
          <motion.nav id="menu-celular" aria-label="Menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease }}
            className="fixed inset-x-0 top-[73px] bottom-0 z-30 overflow-y-auto bg-app px-5 pb-10 pt-4 desk:hidden">
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line/60 py-4 font-display text-[22px] font-bold">
                    {n.label}<Icon name="right" size={18} className="text-t3" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href={LINKS.register} size="L">Criar conta grátis</ButtonLink>
              <ButtonLink href={LINKS.login} size="L" variant="secondary">Entrar no painel</ButtonLink>
            </div>
          </motion.nav>
        )}
    </AnimatePresence>
    </>
  );
}
