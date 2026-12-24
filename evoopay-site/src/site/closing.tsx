import simbolo from "@/assets/evoopay-simbolo.svg";
import { CLOSING, COMPANY, FOOTER, LINKS } from "./content";
import { ButtonLink, Logo } from "./ui";

const sym = typeof simbolo === "string" ? simbolo : (simbolo as { src: string }).src;

export function Closing() {
  return (
    <section aria-labelledby="final-titulo" className="wrap pb-24">
      <div className="relative overflow-hidden rounded-[32px] border border-line-strong px-7 py-14 sm:px-12 sm:py-16"
        style={{ background: "radial-gradient(120% 140% at 100% 0%, #4a27a0 0%, #2a1262 45%, #150735 100%)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sym} alt="" aria-hidden width={400} height={370} className="pointer-events-none absolute -bottom-24 -right-20 w-[260px] opacity-30 sm:w-[340px] desk:bottom-auto desk:right-10 desk:top-1/2 desk:w-[420px] desk:-translate-y-1/2 desk:opacity-90" />
        <div className="relative max-w-[560px] max-desk:pb-20">
          <h2 id="final-titulo" className="type-h2 text-balance">{CLOSING.title}</h2>
          <p className="mt-4 type-lead text-t2">{CLOSING.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={LINKS.register} size="L">{CLOSING.primary}</ButtonLink>
            <ButtonLink href={LINKS.sales} size="L" variant="secondary">{CLOSING.secondary}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line/70 bg-navy/60">
      <div className="wrap grid gap-12 py-16 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="max-w-[340px]">
          <Logo />
          <p className="mt-5 type-small text-t2">{FOOTER.text}</p>
          <ul className="mt-6 flex gap-2">
            {FOOTER.social.map((s) => (
              <li key={s.label}><a href={s.href} className="inline-flex h-9 items-center rounded-full border border-line px-4 type-small-m text-t2 transition-colors hover:border-line-strong hover:text-t1">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {FOOTER.columns.map((c) => (
            <div key={c.title}>
              <h2 className="type-body-b">{c.title}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {c.links.map((l) => <li key={l.label}><a href={l.href} className="type-small text-t2 transition-colors hover:text-t1 [overflow-wrap:anywhere]">{l.label}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap"><div className="flex flex-col gap-4 border-t border-line/70 py-7 desk:flex-row desk:items-center desk:justify-between">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {FOOTER.legal.map((l) => <li key={l.label}><a href={l.href} className="type-small text-t3 transition-colors hover:text-t1">{l.label}</a></li>)}
        </ul>
        <p className="type-small text-t3">{COMPANY.legal}, CNPJ {COMPANY.cnpj}. © {new Date().getFullYear()} {COMPANY.name}.</p>
      </div></div>
    </footer>
  );
}
