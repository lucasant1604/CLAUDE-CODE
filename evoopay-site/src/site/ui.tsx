import type { ReactNode } from "react";
import logo from "@/assets/evoopay-logo.svg";
import { cn } from "@/lib/cn";
import { BLADE, type Blade } from "./content";
import { Icon, type IconName } from "./icon";

const src = (a: string | { src: string }) => (typeof a === "string" ? a : a.src);

export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src(logo)} alt="EvooPay" width={130} height={37} className={cn("h-[30px] w-auto", className)} />;
}

type Variant = "primary" | "secondary" | "ghost";
const variants: Record<Variant, string> = {
  primary: "bg-action text-t1 hover:bg-action-hover hover:shadow-[0_10px_32px_-10px_var(--color-action)]",
  secondary: "border border-line-strong text-t1 hover:bg-subtle hover:border-violeta/60",
  ghost: "text-t2 hover:bg-subtle hover:text-t1",
};
export const buttonClass = (variant: Variant = "primary", size: "M" | "L" = "M", className?: string) =>
  cn("inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-semibold",
    "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-soft active:scale-[0.97]",
    size === "L" ? "h-[52px] px-6 text-[16px]" : "h-11 px-5 text-[15px]", variants[variant], className);

/** Link com cara de botão. Endereço externo abre na mesma aba, como num banco. */
export function ButtonLink({ href, children, variant, size, icon, className }: { href: string; children: ReactNode; variant?: Variant; size?: "M" | "L"; icon?: IconName; className?: string }) {
  return (
    <a href={href} className={buttonClass(variant, size, className)}>
      {icon && <Icon name={icon} size={18} />}
      {children}
    </a>
  );
}

export function SectionHead({ title, text, className, id }: { title: string; text?: string; className?: string; id?: string }) {
  return (
    <div className={cn("max-w-[760px]", className)}>
      <h2 id={id} className="type-h2 text-balance">{title}</h2>
      {text && <p className="mt-4 max-w-[620px] type-lead text-t2 text-pretty">{text}</p>}
    </div>
  );
}

export function Check({ children, blade }: { children: ReactNode; blade?: Blade }) {
  return (
    <li className="flex items-start gap-3 type-small text-t2">
      <span className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full" style={{ background: `${blade ? BLADE[blade].color : "#8b45ff"}26`, color: blade ? BLADE[blade].text : "#c9a4ff" }}>
        <Icon name="check" size={12} />
      </span>
      <span>{children}</span>
    </li>
  );
}

/** Marca de cor de cada meio de pagamento, igual às lâminas da logo. */
export function BladeIcon({ blade, size = 40, className }: { blade: Blade; size?: number; className?: string }) {
  const b = BLADE[blade];
  const icon: IconName = blade === "pix" ? "qr" : blade === "card" ? "card" : "btc";
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-full", className)} style={{ width: size, height: size, background: `${b.color}24`, color: b.text, boxShadow: `inset 0 0 0 1px ${b.color}55` }}>
      <Icon name={icon} size={Math.round(size * 0.48)} />
    </span>
  );
}
