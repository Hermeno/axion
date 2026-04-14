// Teste local do API sem precisar de SMTP
const handler = require('./api/send-email.js').default;

// Mock de req e res
const mockReq = {
  method: 'POST',
  body: {
    nome: 'João Tester',
    email: 'joao@example.com',
    mensagem: 'Olá, esta é uma mensagem de teste!'
  }
};

const mockRes = {
  statusCode: null,
  data: null,
  status(code) {
    this.statusCode = code;
    return {
      json: (data) => {
        this.data = data;
        console.log(`\n✅ Status: ${code}`);
        console.log(`📨 Response:`, JSON.stringify(data, null, 2));
      }
    };
  }
};

// Teste 1: Validação de campos vazios
console.log('\n=== TESTE 1: Campos Vazios ===');
mockReq.body = { nome: '', email: '', mensagem: '' };
handler(mockReq, mockRes);

// Teste 2: Email inválido
console.log('\n=== TESTE 2: Email Inválido ===');
mockReq.body = { nome: 'João', email: 'email-invalido', mensagem: 'teste' };
handler(mockReq, mockRes);

// Teste 3: Sem variáveis de ambiente
console.log('\n=== TESTE 3: Sem Configuração SMTP ===');
mockReq.body = {
  nome: 'João Tester',
  email: 'joao@example.com',
  mensagem: 'Teste de mensagem'
};
handler(mockReq, mockRes);

// Teste 4: Método GET (não permitido)
console.log('\n=== TESTE 4: Método GET (Deve Falhar) ===');
mockReq.method = 'GET';
handler(mockReq, mockRes);

console.log('\n✅ TESTES CONCLUÍDOS!\n');
