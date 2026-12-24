# Como subir o site institucional no servidor

O site é **HTML estático**. O servidor não precisa de Node, pm2, porta nem
systemd — só do nginx que já está lá. O painel em `app.evoopay.io` não é tocado.

Tudo isto foi testado de verdade: o `instalar.sh` rodou ponta a ponta contra um
nginx 1.24 real, e o site respondeu 200 por HTTPS com os cabeçalhos abaixo.

## O que vai no servidor

| Arquivo | Para quê |
|---|---|
| `evoopay-site-estatico.tar.gz` | O site já compilado (1,3 MB, 61 arquivos) |
| `instalar.sh` | Publica, testa e recarrega o nginx |
| `nginx/evoopay.io.conf` | O server block de `evoopay.io` |

## Passo a passo

**1. Mande os arquivos para o servidor**

```bash
scp -r deploy/ SEU_USUARIO@SEU_SERVIDOR:~/evoopay-deploy/
```

**2. Antes de instalar, ache o redirecionamento atual**

Hoje `evoopay.io` responde 302 para `app.evoopay.io/pt-BR`. Esse `return 302`
está em algum arquivo do nginx e precisa sair, senão ele continua ganhando:

```bash
grep -rn "evoopay.io" /etc/nginx/ | grep -i "return\|rewrite"
```

Se o redirecionamento estiver num arquivo **separado** (ex.: `redirect-evoopay`),
desative e guarde:

```bash
sudo mv /etc/nginx/sites-enabled/redirect-evoopay /root/redirect-evoopay.bak
```

Se estiver **dentro** de um arquivo com outras coisas, comente só as linhas do
`server { ... evoopay.io ... return 302 ... }`.

**3. Instale**

```bash
cd ~/evoopay-deploy
sudo ./instalar.sh evoopay-site-estatico.tar.gz
```

O script sozinho: extrai numa release com data, ajusta dono e permissões, faz
backup da config antiga, escolhe a sintaxe de HTTP/2 conforme a versão do nginx,
remove `listen [::]` se a máquina não tiver IPv6, roda `nginx -t` **antes** de
recarregar e só então troca o symlink. Se o `nginx -t` falhar, ele devolve a
config antiga e não recarrega nada — o ar não cai.

**4. Confira**

```bash
curl -sI https://evoopay.io | head -3
curl -s  https://evoopay.io/robots.txt
curl -sI https://evoopay.io/pagina-que-nao-existe | head -1   # tem que ser 404
```

## Certificado

A config espera o certificado em `/etc/letsencrypt/live/evoopay.io/`. Como o
domínio já responde em HTTPS hoje, ele provavelmente já existe. Se não existir:

```bash
sudo certbot certonly --webroot -w /var/www/certbot -d evoopay.io -d www.evoopay.io
```

## Rollback

Volta para a release anterior na hora:

```bash
sudo ln -sfn $(ls -1dt /var/www/evoopay-site/releases/*/ | sed -n 2p) /var/www/evoopay-site/current
sudo systemctl reload nginx
```

Para voltar ao redirecionamento antigo, restaure o `.bak` que o script gravou em
`/etc/nginx/sites-available/evoopay.io.bak-<data>`.

## Publicar uma versão nova depois

```bash
NEXT_PUBLIC_SITE_URL=https://evoopay.io pnpm build
tar -czf evoopay-site-estatico.tar.gz --transform 's,^out,site,' out
```

E rode o `instalar.sh` de novo. Ele guarda as 5 últimas releases.

## O que foi verificado aqui

| Item | Resultado |
|---|---|
| `pnpm build` e `tsc --noEmit` | passam sem erro |
| Export estático | 61 arquivos, 2,3 MB |
| Hidratação (simulador, FAQ, menu) | funciona |
| Erros de console / requisições 4xx | nenhum |
| HTTPS pelo nginx | HTTP/2 200 |
| `http://` e `www.` | 301 para `https://evoopay.io` |
| gzip | ativo |
| `_next/static` | cache de 1 ano |
| HTML | `no-cache` |
| URL inexistente | 404 com a página de erro |
| Cabeçalhos | HSTS, nosniff, SAMEORIGIN, Referrer-Policy |

## Ainda em aberto

O `LEIA-ME.md` lista promessas que vieram do site atual e não foram conferidas:
+200 empresas, 99,9% de disponibilidade, conta em 24h, suporte 24/7 e os itens
de segurança. Você confirmou as **taxas** (PIX 0,5%, cartão 1,99%, cripto 0,8%)
e pediu para publicar assim — o resto fica para ajustar depois, em
`src/site/content.ts`.
