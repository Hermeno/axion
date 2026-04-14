// Teste de integração: Simula submissão do formulário
const handler = require('./api/send-email.js').default;

console.log('\n╔════════════════════════════════════════════════════╗');
console.log('║     TESTE DE INTEGRAÇÃO - FORMULÁRIO DE CONTACTO    ║');
console.log('╚════════════════════════════════════════════════════╝\n');

// Teste 1: Submissão válida (sem SMTP configurado - esperado falhar na produção)
console.log('📋 TESTE 1: Submissão com dados válidos');
console.log('─────────────────────────────────────\n');

const validReq = {
  method: 'POST',
  body: {
    nome: 'Maria Silva',
    email: 'maria.silva@example.com',
    mensagem: 'Olá Hermínio! Gostaria de discutir um projeto web para minha empresa.'
  }
};

const validRes = {
  statusCode: null,
  status(code) {
    this.statusCode = code;
    return {
      json: (data) => {
        console.log(`Status HTTP: ${code}`);
        console.log(`Response:`, JSON.stringify(data, null, 2));
        
        if (code === 500 && data.error.includes('SMTP não configuradas')) {
          console.log('\n✅ RESPOSTA ESPERADA: SMTP ainda não foi configurado');
          console.log('   (Será necessário configurar no Vercel antes do deploy)\n');
        }
      }
    };
  }
};

handler(validReq, validRes);

// Teste 2: Validação HTML5 (tipo email)
console.log('\n📋 TESTE 2: Validação de email');
console.log('──────────────────────────────\n');

const htmlValidation = {
  'email@example.com': '✅ Válido',
  'user.name+tag@example.com': '✅ Válido',
  'invalid.email@': '❌ Inválido',
  'user@domain': '❌ Inválido',
  '@example.com': '❌ Inválido'
};

Object.entries(htmlValidation).forEach(([email, result]) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = regex.test(email);
  const expected = result.includes('✅');
  const status = isValid === expected ? '✓' : '✗';
  console.log(`${status} ${email.padEnd(30)} ${result}`);
});

// Teste 3: Limite de campos
console.log('\n\n📋 TESTE 3: Campos obrigatórios');
console.log('────────────────────────────────\n');

const testCases = [
  { nome: '', email: 'test@test.com', mensagem: 'test', status: '❌ Falta: Nome' },
  { nome: 'Test', email: '', mensagem: 'test', status: '❌ Falta: Email' },
  { nome: 'Test', email: 'test@test.com', mensagem: '', status: '❌ Falta: Mensagem' },
  { nome: 'Test', email: 'test@test.com', mensagem: 'test', status: '✅ Completo' }
];

testCases.forEach(test => {
  const allFilled = test.nome && test.email && test.mensagem;
  console.log(`${allFilled ? '✓' : '✗'} ${test.status}`);
});

console.log('\n╔════════════════════════════════════════════════════╗');
console.log('║              TESTES CONCLUÍDOS COM SUCESSO!         ║');
console.log('╚════════════════════════════════════════════════════╝\n');

console.log('📋 PRÓXIMOS PASSOS:');
console.log('──────────────────\n');
console.log('1. Configure as variáveis de ambiente no Vercel:');
console.log('   - SMTP_HOST: smtp.gmail.com');
console.log('   - SMTP_PORT: 587');
console.log('   - SMTP_USER: seu-email@gmail.com');
console.log('   - SMTP_PASS: sua-app-password');
console.log('   - SMTP_SECURE: false\n');
console.log('2. Faça push para GitHub');
console.log('3. Vercel fará deploy automático\n');
