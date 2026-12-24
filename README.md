# Maurílio Camargo — Landing Page B2B

Landing page estática de consultoria técnica remota, diagnósticos em elétrica/automação industrial e orçamentos técnicos B2B.

- **Domínio:** https://mauriliocamargo.com.br
- **Stack:** HTML5, CSS3 e JavaScript puro (sem build step)
- **Deploy:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## Arquivos principais
- `index.html` — Estrutura e copy da landing page
- `styles.css` — Estilos e responsividade
- `script.js` — Configuração centralizada do WhatsApp Business e gancho de conversão do Google Ads
- `CNAME` — Domínio customizado (`mauriliocamargo.com.br`)

## Configuração rápida
- **WhatsApp Business:** atualizar `WHATSAPP_NUMBER` em `script.js` (somente dígitos: `55 + DDD + número`).
- **Google Ads:** descomentar e substituir `AW-XXXXXXXXXX` em `index.html` e configurar o `send_to` em `script.js`.
