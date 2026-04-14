# Setup Vercel - Hermínio Macamo Portfolio

## Passos para Hospedar no Vercel Free

### 1. Instalar Vercel CLI (Local)
```bash
npm install -g vercel
```

### 2. Configurar SMTP (Duas Opções)

#### **Opção A: Gmail (Recomendado - Grátis)**
1. Ative 2FA na sua conta Gmail
2. Gere uma [App Password](https://myaccount.google.com/apppasswords)
3. Use essas credenciais:
   - SMTP_HOST: smtp.gmail.com
   - SMTP_PORT: 587
   - SMTP_SECURE: false
   - SMTP_USER: seu-email@gmail.com
   - SMTP_PASS: sua-app-password

#### **Opção B: SendGrid (Grátis com limite)**
1. Crie conta em [SendGrid](https://sendgrid.com)
2. Gere uma API Key
3. Credenciais:
   - SMTP_HOST: smtp.sendgrid.net
   - SMTP_PORT: 587
   - SMTP_SECURE: false
   - SMTP_USER: apikey
   - SMTP_PASS: sua-api-key

### 3. Deploy no Vercel
```bash
cd /Users/cash/Desktop/axion
vercel
```

Durante o deploy, configure as variáveis de ambiente:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_SECURE`

### 4. Verificar Status
Acesse seu dashboard Vercel: https://vercel.com/dashboard

---

## Estrutura de Arquivos
```
axion/
├── api/
│   └── send-email.js     (Função Serverless)
├── index.html            (Página principal)
├── code.html
├── package.json          (Dependências)
├── vercel.json           (Configuração Vercel)
└── .git/                 (Repositório Git)
```

## Teste Local (Antes de Deploy)
```bash
npm install
vercel dev
```

Depois acesse: http://localhost:3000

---

**Status:** ✅ Pronto para Vercel Free
