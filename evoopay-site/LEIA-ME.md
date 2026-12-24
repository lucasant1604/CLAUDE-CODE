# Site institucional da EvooPay

Home em uma página, no mesmo visual do painel novo: Next.js 16, React 19, TypeScript, Tailwind 4 e motion. As cores, fontes e ícones são os do painel. A página é estática: o build gera HTML pronto, sem banco e sem API.

## Rodar

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build && pnpm start
```

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço público do site, usado no SEO, no sitemap e na imagem de compartilhamento. Padrão `https://evoopay.io` |

## Onde mexer

| Arquivo | O que tem |
|---|---|
| `src/site/content.ts` | Todo o texto, números, taxas e links. Mude aqui sem mexer no layout |
| `src/site/*.tsx` | Uma seção por arquivo: topo, números, ganhe mais e simulador, estrutura, produtos, painel, passo a passo, desenvolvedores, taxas, dúvidas e rodapé |
| `public/painel/` | Prints do painel novo com dados de exemplo. Troque quando o painel estiver no ar |
| `public/og.png` | Imagem que aparece ao compartilhar o link |

## Confira antes de publicar

Tudo abaixo vira promessa para o cliente:

- **Taxas iniciais** de PIX 0,5%, cartão 1,99% e cripto 0,8%. Vieram do site atual e também alimentam o simulador. Se a taxa real for outra (por exemplo, 1,7%), corrija em `PRICING` no `content.ts`, porque o simulador calcula a economia com esses números.
- **Números:** +200 empresas, 99,9% de disponibilidade, conta ativa em 24h e suporte 24/7, todos tirados do site atual.
- **Segurança:** TLS e AES-256, 2FA obrigatório, logs de auditoria, antifraude e "cartão em adquirente certificada PCI DSS".
- **E-mail e links:** `contato@evoopay.io` e as páginas de termos, privacidade, LGPD, KYC e segurança em `app.evoopay.io`.

**Ficou de fora do site atual:**
- **Depoimentos:** não sei se os clientes autorizaram.
- **"SDKs" e "sandbox":** a documentação não fala deles.
- **"PCI DSS Compliant" e "Subadquirente regulado":** saíram como selos da EvooPay.
- **Menção a dólar:** o site fala só em real e cripto.

O exemplo de código usa a rota real da documentação (`POST /payments/pix/charge` com `X-API-Key`).

## Subir

Hoje `evoopay.io` redireciona (302) para `app.evoopay.io/pt-BR`, onde está a landing atual. Há dois caminhos:

1. **App separado (mais simples):** rode este projeto numa porta livre (por exemplo, 3002) com pm2 ou systemd e aponte o nginx do domínio `evoopay.io` para ela, tirando o redirecionamento. O painel continua em `app.evoopay.io`.
2. **Dentro do `apps/web`:** copie `src/site`, `src/assets`, `public/painel` e o bloco de tokens do `globals.css`, e use `<Home />` na rota da landing atual.

Teste primeiro em localhost e só troque o domínio depois de aprovar.
