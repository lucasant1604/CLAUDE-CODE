/**
 * Todo o texto e os links do site ficam aqui. Mude a copy sem mexer no layout.
 * Números, taxas e selos vieram do site atual (app.evoopay.io/pt-BR) e da documentação.
 * Confira cada um antes de publicar: o que está aqui vira promessa para o cliente.
 */
import type { IconName } from "./icons";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://evoopay.io";

export const LINKS = {
  login: "https://app.evoopay.io/pt-BR/login",
  register: "https://app.evoopay.io/pt-BR/register",
  docs: "https://docs.evoopay.io",
  email: "contato@evoopay.io",
  sales: "mailto:contato@evoopay.io?subject=Quero%20falar%20com%20vendas",
  instagram: "https://www.instagram.com/evoopayoficial/",
  linkedin: "https://www.linkedin.com/company/evoopay",
  youtube: "https://www.youtube.com/@evoopay",
  terms: "https://app.evoopay.io/termos",
  privacy: "https://app.evoopay.io/privacidade",
  cookies: "https://app.evoopay.io/cookies",
  lgpd: "https://app.evoopay.io/lgpd",
  kyc: "https://app.evoopay.io/kyc",
  security: "https://app.evoopay.io/seguranca-legal",
} as const;

export const COMPANY = { name: "EvooPay", legal: "Evoo Payments LTDA", cnpj: "48.316.170/0001-06" };

export const NAV = [
  { label: "Ganhe mais", href: "#ganhe-mais" },
  { label: "Estrutura", href: "#estrutura" },
  { label: "Produtos", href: "#produtos" },
  { label: "Painel", href: "#painel" },
  { label: "Desenvolvedores", href: "#desenvolvedores" },
  { label: "Taxas", href: "#taxas" },
  { label: "Dúvidas", href: "#duvidas" },
];

/** As três lâminas da logo viram os três meios de pagamento, com a mesma cor no site inteiro. */
export const BLADE = {
  pix: { label: "PIX", color: "#05e1fa", text: "#7cf0ff" },
  card: { label: "Cartão", color: "#7342d0", text: "#c3a3ff" },
  crypto: { label: "Cripto", color: "#ea00ab", text: "#ff7fd6" },
} as const;
export type Blade = keyof typeof BLADE;

export const HERO = {
  title: "A estrutura de pagamentos que faz a sua operação faturar mais.",
  text: "PIX, cartão e cripto numa só conta. O dinheiro cai na hora, a taxa cai com o volume e cada etapa tem proteção contra fraude.",
  primary: "Criar conta grátis",
  secondary: "Simular quanto eu ganho",
  facts: ["PIX disponível na hora", "99,9% de disponibilidade", "Suporte humano 24/7"],
  sample: "Pagamentos de exemplo",
  core: ["Antifraude, liquidação", "e registro de cada transação"],
  sources: [
    { blade: "pix" as const, status: ["QR Code gerado", "Pagamento confirmado"] },
    { blade: "card" as const, status: ["Analisando risco", "Aprovado em 3x"] },
    { blade: "crypto" as const, status: ["Aguardando rede", "USDT convertido"] },
  ],
};

/** Pagamentos que chegam no painel do topo. Nomes e valores de exemplo. */
export const FEED: { blade: Blade; who: string; how: string; amount: number }[] = [
  { blade: "pix", who: "Carla M.", how: "PIX", amount: 219.9 },
  { blade: "card", who: "Otávio D.", how: "Cartão em 3x", amount: 450 },
  { blade: "crypto", who: "Carteira externa", how: "USDT", amount: 2000 },
  { blade: "pix", who: "Nimbus Digital", how: "PIX", amount: 1290 },
  { blade: "card", who: "Helena P.", how: "Cartão à vista", amount: 189.9 },
  { blade: "pix", who: "Vértice Cursos", how: "PIX", amount: 3480 },
  { blade: "crypto", who: "Carteira externa", how: "Bitcoin", amount: 5600 },
  { blade: "pix", who: "Rafael T.", how: "PIX", amount: 97 },
];

export const STATS = [
  { value: 200, prefix: "+", suffix: "", label: "empresas recebem com a EvooPay" },
  { value: 99.9, prefix: "", suffix: "%", label: "de disponibilidade, inclusive em dias de pico" },
  { value: 24, prefix: "", suffix: "h", label: "ou menos, do cadastro ao primeiro pagamento" },
  { value: 24, prefix: "", suffix: "/7", label: "de suporte humano, em português" },
];

export const GAIN = {
  title: "Mais dinheiro entrando, menos ficando pelo caminho",
  text: "Cada ponto da estrutura foi pensado para a sua operação receber mais e perder menos.",
  items: [
    { icon: "users" as IconName, title: "Venda para quem paga do jeito que quiser", text: "PIX, cartão e cripto no mesmo checkout. Quem não tem limite no cartão paga no PIX; quem opera em cripto paga em USDT." },
    { icon: "clock" as IconName, title: "Dinheiro na hora, não em 30 dias", text: "O PIX cai em segundos e já fica disponível no saldo para girar a sua operação no mesmo dia." },
    { icon: "trend" as IconName, title: "Taxa que cai com o seu volume", text: "Quanto mais você processa, menos paga por transação. A proposta é feita para o tamanho da sua operação." },
    { icon: "shield" as IconName, title: "Menos perda com fraude", text: "Regras de risco e análise de transações suspeitas seguram o golpe antes de o dinheiro sair." },
  ],
};

/** Simulador. As taxas atuais são só o ponto de partida; a pessoa ajusta. */
export const CALC = {
  title: "Quanto a sua operação ganha a mais",
  volume: "Quanto você recebe por mês",
  fee: "Taxa que você paga hoje",
  method: "Meio de pagamento principal",
  month: "por mês a mais no seu caixa",
  year: "em 12 meses",
  today: "Você paga hoje",
  with: "Com a EvooPay",
  low: "A sua taxa de hoje já é menor que a nossa taxa inicial. Fale com o time: com o seu volume, dá para negociar.",
  note: "Estimativa com a taxa inicial da EvooPay para",
  noteEnd: "A taxa final depende do volume e do contrato.",
  cta: "Quero essa taxa",
  defaults: { pix: 1.49, card: 4.99, crypto: 1.99 },
};

export const STRUCTURE = {
  title: "Uma estrutura em que você pode confiar o seu caixa",
  text: "Todo pagamento passa por cinco camadas antes de virar saldo. Nenhuma delas depende de sorte.",
  layers: [
    { icon: "code" as IconName, title: "Entrada", text: "O pagamento chega pelo link, pelo painel ou pela sua integração via API." },
    { icon: "shield" as IconName, title: "Antifraude", text: "Regras de risco analisam cada transação antes da aprovação." },
    { icon: "card" as IconName, title: "Processamento", text: "PIX, cartão e cripto com parceiros especializados. Cartão em adquirente certificada PCI DSS." },
    { icon: "wallet" as IconName, title: "Liquidação", text: "O valor cai no seu saldo e fica disponível para saque." },
    { icon: "list" as IconName, title: "Registro", text: "Cada ação fica gravada em log de auditoria, e mexer no dinheiro pede código no celular." },
  ],
  badges: ["TLS e AES-256", "2FA obrigatório", "Logs de auditoria", "LGPD", "99,9% de disponibilidade"],
};

export const PRODUCTS = {
  title: "Três jeitos de receber, um saldo só",
  text: "Cada pagamento cai no mesmo saldo, com o mesmo extrato e o mesmo comprovante, venha de onde vier.",
  items: [
    {
      blade: "pix" as Blade,
      title: "PIX que cai na hora",
      text: "Gere a cobrança com QR Code e copia e cola. O dinheiro entra a qualquer hora, inclusive no fim de semana.",
      points: ["QR Code novo para cada cobrança", "Aviso no momento em que o pagamento cai", "Envio de PIX e saques pelo painel ou pela API"],
    },
    {
      blade: "card" as Blade,
      title: "Cartão em todas as bandeiras",
      text: "Venda à vista ou parcelado. O comprador paga pelo link que você manda ou pelo seu checkout, via API.",
      points: ["Todas as bandeiras de crédito", "À vista ou parcelado", "Link de pagamento pronto para mandar"],
    },
    {
      blade: "crypto" as Blade,
      title: "Cripto convertido em reais",
      text: "Receba em Bitcoin, Ethereum ou USDT e veja o valor em reais no saldo, sem ficar exposto à variação.",
      points: ["Bitcoin, Ethereum e USDT", "Conversão automática para reais", "Saque em cripto quando precisar"],
    },
  ],
  extras: [
    { icon: "link" as IconName, title: "Links de pagamento", text: "Valor fixo ou livre, para mandar por WhatsApp ou e-mail." },
    { icon: "receipt" as IconName, title: "Comprovante de cada pagamento", text: "PDF ou imagem com a marca EvooPay e todos os dados da transação." },
    { icon: "users" as IconName, title: "Equipe com permissões", text: "Cada pessoa vê e faz só o que o papel dela permite." },
  ],
};

export const STEPS = {
  title: "Do cadastro ao primeiro pagamento em menos de 24 horas",
  items: [
    { icon: "adduser" as IconName, title: "Crie a conta", text: "Cadastre a empresa em cerca de 5 minutos, sem papelada.", time: "5 min" },
    { icon: "code" as IconName, title: "Integre ou use o painel", text: "Conecte seu sistema pela API ou cobre direto do painel, sem precisar de programador.", time: "No seu ritmo" },
    { icon: "in" as IconName, title: "Comece a receber", text: "Com a conta ativa, as cobranças por PIX, cartão e cripto já podem ser pagas.", time: "Menos de 24h" },
  ],
};

export const SHOWCASE = {
  title: "Um painel feito para quem vive de receber",
  text: "Tudo o que entra e sai, em tempo real, no computador e no celular.",
  sample: "Telas do painel com dados de exemplo",
  tabs: [
    { id: "visao", label: "Visão geral", text: "Saldo disponível, entradas e saídas do período e os últimos pagamentos, logo ao entrar.", src: "/painel/dashboard.webp" },
    { id: "cobrar", label: "Cobrar", text: "Escolha PIX, cartão ou cripto, digite o valor e mande o QR Code ou o link.", src: "/painel/cobrar.webp" },
    { id: "transacoes", label: "Transações", text: "Filtre por período, meio de pagamento e status, e exporte o que precisar.", src: "/painel/transacoes.webp" },
    { id: "saques", label: "Saques", text: "Peça saques para a sua chave PIX e acompanhe cada um até cair.", src: "/painel/saques.webp" },
    { id: "comprovante", label: "Comprovante", text: "Comprovante com a marca EvooPay, em PDF ou imagem, para mandar ao cliente.", src: "/painel/comprovante.webp" },
  ],
  phone: "/painel/celular.webp",
};

export const DEVELOPERS = {
  title: "Sua primeira cobrança PIX numa requisição",
  text: "Gere a chave de API no painel, envie a cobrança e receba o QR Code na resposta. A cada mudança de status, um webhook avisa o seu sistema.",
  points: ["Autenticação por chave de API", "Webhook a cada mudança de status", "PIX, cartão, cripto, links e saques na mesma API"],
  cta: "Ver documentação",
  run: "Enviar exemplo",
  sample: "Resposta de exemplo",
  curl: `curl -X POST https://app.evoopay.io/api/v1/payments/pix/charge \\
  -H "X-API-Key: $EVOOPAY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 100.00,
    "description": "Pedido #123",
    "customerName": "João Silva",
    "customerDocument": "12345678901",
    "customerEmail": "cliente@exemplo.com"
  }'`,
  node: `const res = await fetch("https://app.evoopay.io/api/v1/payments/pix/charge", {
  method: "POST",
  headers: {
    "X-API-Key": process.env.EVOOPAY_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    amount: 100.0,
    description: "Pedido #123",
    customerName: "João Silva",
    customerDocument: "12345678901",
  }),
});
const { data } = await res.json();
console.log(data.pixCode); // copia e cola do PIX`,
  response: `{
  "success": true,
  "data": {
    "transactionId": "txn_01HXY4ABC",
    "pixCode": "00020126580014br.gov.bcb.pix0136…",
    "expiresAt": "2026-12-23T15:00:00Z",
    "amount": 100.00,
    "feeAmount": 0.99,
    "netAmount": 99.01,
    "status": "PENDING"
  }
}`,
};

export const SECURITY = {
  title: "Proteção em cada etapa do dinheiro",
  text: "Do login ao saque, cada passo tem uma barreira. E tudo fica registrado.",
  links: [
    { label: "Segurança", href: LINKS.security },
    { label: "LGPD", href: LINKS.lgpd },
    { label: "Privacidade", href: LINKS.privacy },
    { label: "KYC", href: LINKS.kyc },
  ],
  items: [
    { icon: "phone" as IconName, title: "Código no celular", text: "Verificação em duas etapas obrigatória para a equipe e para cada saque." },
    { icon: "lock" as IconName, title: "Dados criptografados", text: "Conexões com TLS e dados sensíveis guardados com AES-256." },
    { icon: "card" as IconName, title: "Cartão em ambiente certificado", text: "Os dados de cartão são processados por adquirente certificada PCI DSS." },
    { icon: "shield" as IconName, title: "Antifraude", text: "Regras de risco e análise de transações suspeitas antes de o dinheiro sair." },
    { icon: "list" as IconName, title: "Registro de cada ação", text: "Logs de auditoria mostram quem fez o quê, e quando." },
    { icon: "scale" as IconName, title: "LGPD", text: "Dados tratados conforme a Lei Geral de Proteção de Dados." },
  ],
};

export const PRICING = {
  title: "Taxas claras, negociáveis por volume",
  text: "Você paga só pelo que recebe. Sem taxa de setup e sem fidelidade.",
  plans: [
    { blade: "pix" as Blade, name: "PIX", rate: "0,5%", unit: "por transação recebida", points: ["Recebimento a qualquer hora", "QR Code e copia e cola", "Envio de PIX pelo painel"] },
    { blade: "card" as Blade, name: "Cartão de crédito", rate: "1,99%", unit: "à vista ou parcelado", points: ["Todas as bandeiras", "Link de pagamento", "Checkout pela API"] },
    { blade: "crypto" as Blade, name: "Cripto", rate: "0,8%", unit: "Bitcoin, Ethereum e USDT", points: ["Conversão para reais", "Valor em reais no saldo", "Saque em cripto"] },
  ],
  from: "a partir de",
  note: "Recebe muito por mês? A taxa cai conforme o volume.",
  cta: "Falar com vendas",
};

export const FAQ = {
  title: "Dúvidas frequentes",
  text: "Não achou a resposta? O time responde 24 horas, em português.",
  items: [
    { q: "Quanto custa para começar?", a: "Nada. Não cobramos taxa de setup, não pedimos cartão de crédito e não há fidelidade. Você paga só a taxa das transações recebidas." },
    { q: "Em quanto tempo começo a receber?", a: "O cadastro leva cerca de 5 minutos. Depois que a conta é ativada, o que costuma levar menos de 24 horas, você já pode receber." },
    { q: "Quais meios de pagamento posso aceitar?", a: "PIX, cartão de crédito de todas as bandeiras, à vista ou parcelado, e criptomoedas: Bitcoin, Ethereum e USDT, com conversão automática para reais." },
    { q: "Preciso de programador para usar?", a: "Não. Pelo painel você cria cobranças, links de pagamento e saques sem escrever código. Se quiser integrar seu sistema, a API REST tem documentação com exemplos em cURL e Node.js." },
    { q: "As taxas podem ser negociadas?", a: "Sim. As taxas caem conforme o volume processado. Fale com o time comercial para receber uma proposta." },
    { q: "Como a EvooPay protege os meus dados?", a: "As conexões usam TLS, os dados sensíveis ficam criptografados com AES-256, a verificação em duas etapas é obrigatória e cada ação fica registrada em log de auditoria, conforme a LGPD." },
  ],
};

export const CLOSING = {
  title: "Sua operação pronta para faturar mais",
  text: "Crie a conta em minutos ou fale com o time comercial para uma proposta do tamanho da sua operação.",
  primary: "Criar conta grátis",
  secondary: "Falar com vendas",
};

export const FOOTER = {
  text: "Pagamentos por PIX, cartão e cripto para empresas que precisam receber sem parar.",
  columns: [
    { title: "Produtos", links: [{ label: "PIX", href: "#produtos" }, { label: "Cartão de crédito", href: "#produtos" }, { label: "Cripto", href: "#produtos" }, { label: "Links de pagamento", href: "#produtos" }] },
    { title: "Empresa", links: [{ label: "Como funciona", href: "#como-funciona" }, { label: "Segurança", href: "#seguranca" }, { label: "Taxas", href: "#taxas" }, { label: "Documentação", href: LINKS.docs }] },
    { title: "Ajuda", links: [{ label: LINKS.email, href: `mailto:${LINKS.email}` }, { label: "Falar com vendas", href: LINKS.sales }, { label: "Entrar no painel", href: LINKS.login }, { label: "Criar conta", href: LINKS.register }] },
  ],
  legal: [
    { label: "Termos de uso", href: LINKS.terms },
    { label: "Privacidade", href: LINKS.privacy },
    { label: "Cookies", href: LINKS.cookies },
    { label: "LGPD", href: LINKS.lgpd },
    { label: "KYC", href: LINKS.kyc },
    { label: "Segurança", href: LINKS.security },
  ],
  social: [
    { label: "Instagram", href: LINKS.instagram },
    { label: "LinkedIn", href: LINKS.linkedin },
    { label: "YouTube", href: LINKS.youtube },
  ],
};
