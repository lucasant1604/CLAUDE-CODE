"use client";

import { AnimatePresence, motion } from "motion/react";
import { Fragment, useState } from "react";
import { cn } from "@/lib/cn";
import { DEVELOPERS, LINKS } from "./content";
import { Icon } from "./icon";
import { ease } from "./motion";
import { ButtonLink, Check, SectionHead } from "./ui";

const LANGS = [{ id: "curl", label: "cURL", code: DEVELOPERS.curl }, { id: "node", label: "Node.js", code: DEVELOPERS.node }] as const;

/** Cores simples: textos entre aspas, números e comentários. */
function Code({ code }: { code: string }) {
  const parts = code.split(/("(?:[^"\\]|\\.)*"|'[^']*'|(?<=^|\s)\/\/.*$|\b\d+(?:\.\d+)?\b)/gm);
  return (
    <>
      {parts.map((p, i) => {
        const c = p.startsWith("//") ? "text-t3" : /^["']/.test(p) ? "text-[#7cf0ff]" : /^\d/.test(p) ? "text-[#ff7fd6]" : undefined;
        return c ? <span key={i} className={c}>{p}</span> : <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

export function Developers() {
  const [lang, setLang] = useState<(typeof LANGS)[number]["id"]>("curl");
  const [sent, setSent] = useState(0);
  const [copied, setCopied] = useState(false);
  const code = LANGS.find((l) => l.id === lang)!.code;
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* sem permissão: segue sem copiar */ }
  };

  return (
    <section id="desenvolvedores" aria-labelledby="dev-titulo" className="band border-t border-line/70 bg-navy/50">
      <div className="wrap grid gap-12 desk:grid-cols-[minmax(0,420px)_minmax(0,1fr)] desk:items-start desk:gap-16">
        <div className="desk:sticky desk:top-28">
          <SectionHead id="dev-titulo" title={DEVELOPERS.title} text={DEVELOPERS.text} />
          <ul className="mt-8 flex flex-col gap-3">{DEVELOPERS.points.map((p) => <Check key={p}>{p}</Check>)}</ul>
          <ButtonLink href={LINKS.docs} variant="secondary" icon="code" className="mt-9">{DEVELOPERS.cta}</ButtonLink>
        </div>

        <div className="min-w-0 overflow-hidden rounded-[22px] border border-line-strong bg-[#0b051e] shadow-[0_40px_100px_-50px_rgba(5,225,250,0.35)]">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
            <div role="tablist" aria-label="Linguagem do exemplo" className="flex gap-1">
              {LANGS.map((l) => (
                <button key={l.id} type="button" role="tab" aria-selected={lang === l.id} onClick={() => setLang(l.id)}
                  className={cn("relative h-8 rounded-full px-3.5 type-small-m transition-colors", lang === l.id ? "text-t1" : "text-t3 hover:text-t1")}>
                  {lang === l.id && <motion.span layoutId="dev-lang" transition={{ duration: 0.3, ease }} className="absolute inset-0 rounded-full bg-subtle" />}
                  <span className="relative">{l.label}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={copy} className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-full px-3 type-small-m text-t2 hover:bg-subtle hover:text-t1">
              <Icon name={copied ? "check" : "copy"} size={15} />{copied ? "Copiado" : "Copiar"}
            </button>
          </div>
          <pre className="overflow-x-auto px-5 py-5 type-code text-t1 sm:px-6"><code><Code code={code} /></code></pre>
          <div className="border-t border-line px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="type-small text-t3">POST /payments/pix/charge</span>
              <button type="button" onClick={() => setSent((n) => n + 1)}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-action px-4 type-small-m transition-colors hover:bg-action-hover active:scale-[0.97]">
                <Icon name="play" size={14} />{DEVELOPERS.run}
              </button>
            </div>
            <AnimatePresence mode="wait">
              {sent > 0 && (
                <motion.div key={sent} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
                  <div className="mt-4 flex items-center gap-2 type-tiny text-t3">
                    <span className="rounded-full bg-ok-soft px-2 py-0.5 text-ok">Resposta</span>{DEVELOPERS.sample}
                  </div>
                  <pre className="mt-3 overflow-x-auto rounded-xl bg-navy p-4 type-code text-t2">
                    {DEVELOPERS.response.split("\n").map((l, i) => (
                      <motion.span key={i} className="block" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2, delay: 0.15 + i * 0.045 }}>
                        {l ? <Code code={l} /> : " "}
                      </motion.span>
                    ))}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
