# 📘 Guia de Instalação Completo - Food Delivery App

## 🎯 Visão Geral

Este projeto agora possui:
- ✅ **Frontend React** (já existente)
- ✅ **Backend Node.js/Express** (recém implementado)
- ✅ **Banco de Dados MongoDB**
- ✅ **Autenticação completa** (JWT, OAuth, 2FA)
- ✅ **Todas as funcionalidades dos backlogs**

---

## 📋 Pré-requisitos

### Softwares Necessários

1. **Node.js** (v16 ou superior)
   - Download: https://nodejs.org/

2. **MongoDB** (v5 ou superior)
   - Download: https://www.mongodb.com/try/download/community
   - Ou use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

3. **Git** (opcional, para controle de versão)
   - Download: https://git-scm.com/

---

## 🚀 Instalação Passo a Passo

### 1. ~~Instalar MongoDB~~ NÃO É MAIS NECESSÁRIO! ✅

**Agora usamos SQLite** - Não precisa instalar nada!

O banco de dados é criado automaticamente em um arquivo local (`server/database.sqlite`).

**Vantagens:**
- ✅ Zero configuração
- ✅ Sem instalação de software adicional
- ✅ Funciona imediatamente
- ✅ Perfeito para desenvolvimento

---

### 2. Configurar Backend

```bash
# 1. Navegue para a pasta do servidor
cd server

# 2. Instale as dependências
npm install

# 3. Copie o arquivo de exemplo
copy .env.example .env

# 4. Edite o arquivo .env com suas configurações
notepad .env
```

#### Configuração do .env

```env
# Server
PORT=5000
NODE_ENV=development

# Database (SQLite - arquivo local, não precisa configurar!)
# O banco será criado automaticamente em server/database.sqlite

# JWT (IMPORTANTE: Mude estes valores!)
JWT_SECRET=sua-chave-secreta-super-segura-aqui-123456
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=sua-chave-refresh-super-segura-aqui-789
JWT_REFRESH_EXPIRE=30d

# OAuth Google (Opcional - para login social)
GOOGLE_CLIENT_ID=seu-google-client-id
GOOGLE_CLIENT_SECRET=seu-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# OAuth Facebook (Opcional - para login social)
FACEBOOK_APP_ID=seu-facebook-app-id
FACEBOOK_APP_SECRET=seu-facebook-app-secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/api/auth/facebook/callback

# Stripe (Opcional - para pagamentos reais)
STRIPE_SECRET_KEY=sk_test_sua_chave_stripe
STRIPE_PUBLISHABLE_KEY=pk_test_sua_chave_publica_stripe

# Email (Opcional - para recuperação de senha)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu-email@gmail.com
EMAIL_PASSWORD=sua-senha-de-app

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Encryption (para cartões de crédito)
ENCRYPTION_KEY=sua-chave-de-32-caracteres-aqui
```

---

### 3. Configurar Frontend

```bash
# 1. Volte para a pasta raiz
cd ..

# 2. Instale dependências do frontend (se ainda não instalou)
npm install

# 3. Crie arquivo .env no frontend
echo VITE_API_URL=http://localhost:5000/api > .env
```

---

### 4. Iniciar Aplicação

#### Terminal 1 - Backend
```bash
cd server
npm run dev
```

Você verá:
```
🚀 Server running on port 5000
📱 Frontend URL: http://localhost:5173
✅ MongoDB Connected: localhost
```

#### Terminal 2 - Frontend
```bash
npm run dev
```

Você verá:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🧪 Testar a Aplicação

### 1. Health Check do Backend

Abra o navegador em: http://localhost:5000/health

Deve retornar:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### 2. Testar Frontend

Abra: http://localhost:5173

Você deve ver a tela de Splash → Login

### 3. Criar Primeiro Usuário

1. Clique em "Criar conta"
2. Preencha os dados:
   - Nome: Seu Nome
   - Email: teste@example.com
   - Senha: Teste@123
3. Clique em "Cadastrar"
4. Você será redirecionado para a Home

---

## 📊 Popular Banco de Dados (Opcional)

### Adicionar Produtos de Exemplo

Crie um arquivo `server/seed.js`:

```javascript
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Product from './models/Product.js'

dotenv.config()

const products = [
  {
    name: 'Big Mac',
    description: 'Dois hambúrgueres, alface, queijo, molho especial',
    price: 25.90,
    image: '/images/burger1.jpg',
    category: 'burger',
    restaurant: "McDonald's",
    rating: 4.5,
    reviewCount: 120
  },
  // Adicione mais produtos...
]

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    await Product.deleteMany({})
    await Product.insertMany(products)
    console.log('✅ Banco de dados populado!')
    process.exit()
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

seedDB()
```

Execute:
```bash
node seed.js
```

---

## 🔧 Solução de Problemas

### Erro: "Cannot connect to MongoDB"

**Solução:**
1. Verifique se o MongoDB está rodando: `mongod`
2. Verifique a MONGODB_URI no .env
3. Se usar Atlas, verifique IP whitelist

### Erro: "Port 5000 already in use"

**Solução:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Ou mude a porta no .env
PORT=5001
```

### Erro: "Module not found"

**Solução:**
```bash
# Reinstale dependências
cd server
rm -rf node_modules
npm install
```

### Frontend não conecta ao Backend

**Solução:**
1. Verifique se o backend está rodando
2. Verifique CORS no `server/server.js`
3. Verifique VITE_API_URL no `.env` do frontend

---

## 🔐 Configurar OAuth (Opcional)

### Google OAuth

1. Acesse: https://console.cloud.google.com/
2. Crie um projeto
3. Ative Google+ API
4. Crie credenciais OAuth 2.0
5. Adicione redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copie Client ID e Secret para o .env

### Facebook OAuth

1. Acesse: https://developers.facebook.com/
2. Crie um app
3. Adicione Facebook Login
4. Configure redirect URI: `http://localhost:5000/api/auth/facebook/callback`
5. Copie App ID e Secret para o .env

---

## 💳 Configurar Stripe (Opcional)

1. Acesse: https://stripe.com/
2. Crie uma conta
3. Acesse Dashboard → Developers → API Keys
4. Copie as chaves de teste para o .env

---

## 📧 Configurar Email (Opcional)

### Gmail

1. Ative verificação em 2 etapas
2. Gere senha de app: https://myaccount.google.com/apppasswords
3. Use a senha gerada no .env

---

## 🎉 Pronto!

Sua aplicação está completa com:

✅ Frontend React funcionando
✅ Backend Node.js/Express
✅ MongoDB conectado
✅ Autenticação JWT
✅ Todas as funcionalidades dos backlogs

### Próximos Passos

1. **Testar todas as funcionalidades**
2. **Adicionar mais produtos**
3. **Configurar OAuth** (opcional)
4. **Configurar Stripe** (opcional)
5. **Deploy** (Heroku, Vercel, etc)

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs do servidor
2. Verifique o console do navegador (F12)
3. Consulte a documentação: `server/README.md`
4. Revise o arquivo: `BACKLOGS_IMPLEMENTADOS.md`

---

**Desenvolvido com ❤️ para o Projeto Integrador**
