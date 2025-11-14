# Food Delivery API - Backend

API completa para aplicativo de delivery de comida com autenticação JWT, OAuth, 2FA e integração com Stripe.

## 🚀 Funcionalidades Implementadas

### ✅ Autenticação e Segurança
- [x] Registro e login com JWT
- [x] Login social (Google OAuth, Facebook OAuth)
- [x] Autenticação em dois fatores (2FA) com QR Code
- [x] Refresh tokens
- [x] Recuperação de senha por email
- [x] Rate limiting
- [x] Helmet para segurança
- [x] Bcrypt para hash de senhas
- [x] Validação de inputs com express-validator

### ✅ Usuários
- [x] Visualizar perfil
- [x] Editar perfil
- [x] Upload de foto de perfil
- [x] Alterar senha

### ✅ Produtos
- [x] Listar produtos com paginação
- [x] Buscar produtos (full-text search)
- [x] Filtrar por categoria
- [x] Detalhes do produto

### ✅ Pedidos
- [x] Criar pedido
- [x] Listar pedidos do usuário
- [x] Rastreamento em tempo real (Socket.IO)
- [x] Atualizar status do pedido
- [x] Cancelar pedido
- [x] Histórico de status

### ✅ Endereços
- [x] CRUD completo de endereços
- [x] Validação de CEP com ViaCEP
- [x] Endereço padrão

### ✅ Pagamentos
- [x] Gerenciar cartões de crédito
- [x] Integração com Stripe
- [x] Processamento de pagamentos
- [x] Criptografia de dados sensíveis

### ✅ Avaliações (Reviews)
- [x] Criar avaliação de produto
- [x] Listar avaliações por produto
- [x] Atualização automática de rating do produto

### ✅ Favoritos
- [x] Adicionar/remover produtos favoritos
- [x] Listar favoritos do usuário

### ✅ Cupons de Desconto
- [x] Validar cupom
- [x] Aplicar desconto
- [x] Cupons de porcentagem e valor fixo
- [x] Limite de uso

### ✅ Notificações
- [x] Sistema de notificações
- [x] Marcar como lida
- [x] Contador de não lidas
- [x] Notificações em tempo real (Socket.IO)

## 📦 Instalação

```bash
cd server
npm install
```

## ⚙️ Configuração

1. Copie o arquivo `.env.example` para `.env`:
```bash
cp .env.example .env
```

2. Configure as variáveis de ambiente no arquivo `.env`:
   - MongoDB URI
   - JWT secrets
   - Credenciais OAuth (Google, Facebook)
   - Stripe API keys
   - Configurações de email

## 🗄️ Banco de Dados

Certifique-se de ter o MongoDB instalado e rodando:

```bash
# Instalar MongoDB (Windows)
# Baixe de: https://www.mongodb.com/try/download/community

# Iniciar MongoDB
mongod
```

## 🏃 Executar

```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

O servidor estará rodando em `http://localhost:5000`

## 📚 Documentação da API

### Autenticação

#### Registro
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "Senha@123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "password": "Senha@123",
  "twoFactorCode": "123456" // Opcional, se 2FA estiver ativado
}
```

#### Google OAuth
```http
GET /api/auth/google
```

#### Ativar 2FA
```http
POST /api/auth/2fa/enable
Authorization: Bearer {token}
```

### Produtos

#### Listar produtos
```http
GET /api/products?page=1&limit=20
```

#### Buscar produtos
```http
GET /api/products/search?q=pizza
```

#### Produtos por categoria
```http
GET /api/products/category/burger
```

### Pedidos

#### Criar pedido
```http
POST /api/orders
Authorization: Bearer {token}
Content-Type: application/json

{
  "items": [
    {
      "product": "product_id",
      "quantity": 2,
      "price": 25.90,
      "notes": "Sem cebola"
    }
  ],
  "address": "address_id",
  "payment": {
    "method": "credit_card",
    "card": "card_id"
  },
  "subtotal": 51.80,
  "coupon": "coupon_id"
}
```

#### Listar pedidos
```http
GET /api/orders?status=pending
Authorization: Bearer {token}
```

### Endereços

#### Validar CEP
```http
GET /api/addresses/validate-cep/01310-100
Authorization: Bearer {token}
```

#### Criar endereço
```http
POST /api/addresses
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "home",
  "cep": "01310-100",
  "street": "Av. Paulista",
  "number": "1000",
  "neighborhood": "Bela Vista",
  "city": "São Paulo",
  "state": "SP"
}
```

### Cupons

#### Validar cupom
```http
POST /api/coupons/validate
Authorization: Bearer {token}
Content-Type: application/json

{
  "code": "PRIMEIRACOMPRA",
  "orderValue": 50.00
}
```

## 🔌 WebSocket (Socket.IO)

### Eventos

#### Conectar ao pedido
```javascript
socket.emit('join-order', orderId)
```

#### Receber atualizações
```javascript
socket.on('order-status-updated', (data) => {
  console.log('Status:', data.status)
})
```

## 🧪 Testes

```bash
npm test
```

## 📁 Estrutura do Projeto

```
server/
├── config/
│   ├── database.js       # Configuração MongoDB
│   └── passport.js       # Configuração OAuth
├── controllers/          # Lógica de negócio
├── middleware/           # Middlewares (auth, upload, etc)
├── models/              # Modelos do MongoDB
├── routes/              # Rotas da API
├── utils/               # Utilitários (email, etc)
├── uploads/             # Arquivos enviados
├── .env.example         # Exemplo de variáveis de ambiente
├── server.js            # Arquivo principal
└── package.json
```

## 🔒 Segurança

- ✅ Helmet para headers de segurança
- ✅ Rate limiting para prevenir ataques
- ✅ Validação de inputs
- ✅ Sanitização de dados
- ✅ CORS configurado
- ✅ Bcrypt para senhas
- ✅ JWT para autenticação
- ✅ 2FA opcional
- ✅ Criptografia de dados sensíveis

## 📝 Licença

MIT
