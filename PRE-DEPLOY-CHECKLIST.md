# ✅ CHECKLIST PRÉ-DEPLOY VERCEL

## Testes Executados ✓
- [x] Validação de campos vazios
- [x] Validação de email
- [x] Método HTTP (POST/GET)
- [x] Tratamento de erros
- [x] Integração do formulário
- [x] Estrutura do projeto

## Antes de Fazer Deploy

### 1️⃣ Verificar Estrutura
```bash
cd /Users/cash/Desktop/axion
ls -la
# Deve existir:
# ✅ api/send-email.js
# ✅ index.html
# ✅ package.json
# ✅ vercel.json
# ✅ .git/ (repositório)
```

### 2️⃣ Testar Localmente (Opcional)
```bash
node test.js              # Testes unitários
node test-integration.js  # Teste completo
```

### 3️⃣ Fazer Commit
```bash
git add .
git commit -m "Setup Node.js API para Vercel"
git push origin main
```

### 4️⃣ Setup SMTP (CRÍTICO!)
Escolha uma opção:

#### **Opção A: Gmail (Recomendado)**
1. Ative 2FA em https://myaccount.google.com/security
2. Gere App Password: https://myaccount.google.com/apppasswords
3. Copie a senha de 16 caracteres

#### **Opção B: SendGrid**
1. Crie conta em https://sendgrid.com
2. Gere API Key em "Settings > API Keys"

### 5️⃣ Deploy no Vercel
```bash
npm install -g vercel
vercel
```

Durante o setup, quando pedir variáveis de ambiente:

**Para Gmail:**
```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_USER = seu-email@gmail.com
SMTP_PASS = senha-app-16-caracteres
SMTP_SECURE = false
```

**Para SendGrid:**
```
SMTP_HOST = smtp.sendgrid.net
SMTP_PORT = 587
SMTP_USER = apikey
SMTP_PASS = sua-api-key
SMTP_SECURE = false
```

### 6️⃣ Verificar Deploy
- Acesse seu domínio Vercel
- Teste o formulário
- Verifique se recebeu email em `herminiomacamo6@gmail.com`

## Status Atual
- ✅ API Node.js criado
- ✅ Testes passando
- ✅ Formulário configurado
- ⏳ Aguardando: Configuração SMTP + Deploy

## Ficheiros Criados/Modificados
```
axion/
├── api/
│   └── send-email.js          (NOVO - API Vercel)
├── test.js                    (NOVO - Testes unitários)
├── test-integration.js        (NOVO - Testes integração)
├── package.json               (MODIFICADO - Adicionado nodemailer)
├── vercel.json                (NOVO - Config Vercel)
├── index.html                 (MODIFICADO - Fetch para /api/send-email)
└── VERCEL_SETUP.md            (NOVO - Documentação)
```

---

**Dúvidas?** Mensagem via WhatsApp: +258 84 205 9826
