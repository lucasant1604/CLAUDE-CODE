import { ButtonLink, Logo } from "@/site/ui";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh place-content-center justify-items-start gap-6 py-20">
      <Logo />
      <h1 className="type-h2">Esta página não existe</h1>
      <p className="type-lead text-t2">O endereço pode ter mudado. Volte para o início ou entre no painel.</p>
      <ButtonLink href="/">Voltar ao início</ButtonLink>
    </main>
  );
}
