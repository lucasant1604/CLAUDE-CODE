import { cn } from "@/lib/cn";
import { BLADE, LINKS, PRICING } from "./content";
import { ButtonLink, Check, SectionHead } from "./ui";

export function Pricing() {
  return (
    <section id="taxas" aria-labelledby="taxas-titulo" className="band border-t border-line/70 bg-navy/50">
      <div className="wrap">
        <SectionHead id="taxas-titulo" title={PRICING.title} text={PRICING.text} />
        <div className="mt-12 grid overflow-hidden rounded-[28px] border border-line bg-surface/50 desk:grid-cols-3">
          {PRICING.plans.map((p, i) => (
            <div key={p.name} className={cn("p-7 sm:p-9", i > 0 && "border-t border-line desk:border-l desk:border-t-0")}>
              <h3 className="flex items-center gap-2.5 type-body-b"><span className="size-2.5 rounded-full" style={{ background: BLADE[p.blade].color }} />{p.name}</h3>
              <p className="mt-6 type-small text-t3">{PRICING.from}</p>
              <p className="font-display text-[56px] font-extrabold leading-[1.05] tracking-[-0.04em] tabular">{p.rate}</p>
              <p className="mt-1 type-small text-t2">{p.unit}</p>
              <ul className="mt-7 flex flex-col gap-2.5">{p.points.map((x) => <Check key={x} blade={p.blade}>{x}</Check>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-[22px] border border-line px-6 py-5 md:flex-row md:items-center md:justify-between">
          <p className="type-body text-t2">{PRICING.note}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={LINKS.sales} variant="secondary" icon="msg">{PRICING.cta}</ButtonLink>
            <ButtonLink href={LINKS.register}>Criar conta grátis</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
