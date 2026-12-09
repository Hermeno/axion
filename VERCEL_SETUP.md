# Deploy no Vercel - Site Estático

## Setup Rápido (2 minutos)

### 1. Instale Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy
```bash
cd /Users/cash/Desktop/axion
vercel
```

### 3. Teste o Formulário
- Acesse seu domínio Vercel
- Preencha o formulário de contacto
- O seu programa de email abre com a mensagem pronta para `herminiomacamo6@gmail.com`

---

## Como Funciona?

O formulário não precisa de servidor: ao enviar, abre o email do visitante com a mensagem pronta. Cada push para `main` no GitHub publica o site automaticamente.

## Estrutura
```
axion/
├── index.html          (Página única)
├── css/style.css
├── js/main.js
├── img/hero.jpg
└── .git/
```

## Status: ✅ Pronto para Hospedar

