# 🔄 Migração para SQLite + Sequelize

## ✅ O que foi alterado

O backend foi migrado de **MongoDB + Mongoose** para **SQLite + Sequelize**.

### Vantagens do SQLite

✅ **Sem instalação** - Não precisa instalar MongoDB  
✅ **Arquivo local** - Banco de dados em um único arquivo  
✅ **Mais simples** - Ideal para desenvolvimento e testes  
✅ **Portável** - Fácil de compartilhar e fazer backup  
✅ **Zero configuração** - Funciona imediatamente  

---

## 📦 Instalação Simplificada

### 1. Instalar dependências

```bash
cd server
npm install
```

Isso instalará:
- `sequelize` - ORM para SQL
- `sqlite3` - Driver do SQLite

### 2. Configurar variáveis de ambiente

```bash
copy .env.example .env
```

**Não precisa configurar banco de dados!** O SQLite cria automaticamente o arquivo `database.sqlite`.

### 3. Iniciar servidor

```bash
npm run dev
```

O servidor irá:
1. Criar o arquivo `server/database.sqlite`
2. Criar todas as tabelas automaticamente
3. Estar pronto para uso!

---

## 🗄️ Estrutura do Banco

### Tabelas Criadas Automaticamente

- `users` - Usuários
- `products` - Produtos
- `orders` - Pedidos
- `order_items` - Itens dos pedidos
- `addresses` - Endereços
- `payment_methods` - Métodos de pagamento
- `reviews` - Avaliações
- `favorites` - Favoritos
- `coupons` - Cupons
- `notifications` - Notificações
- `refresh_tokens` - Tokens de refresh

### Relacionamentos

```
User
  ├── hasMany Orders
  ├── hasMany Addresses
  ├── hasMany PaymentMethods
  ├── hasMany Reviews
  ├── hasMany Favorites
  └── hasMany Notifications

Order
  ├── belongsTo User
  ├── belongsTo Address
  ├── belongsTo PaymentMethod
  ├── belongsTo Coupon
  └── hasMany OrderItems

Product
  ├── hasMany Reviews
  ├── hasMany Favorites
  └── hasMany OrderItems
```

---

## 🔧 Diferenças Principais

### MongoDB (Antes)
```javascript
// Mongoose
const user = await User.findById(id)
const users = await User.find({ email: 'test@test.com' })
```

### SQLite + Sequelize (Agora)
```javascript
// Sequelize
const user = await User.findByPk(id)
const users = await User.findAll({ where: { email: 'test@test.com' } })
```

### IDs
- **MongoDB**: `_id` (ObjectId)
- **SQLite**: `id` (Integer auto-increment)

### Timestamps
- **MongoDB**: `createdAt`, `updatedAt`
- **SQLite**: `createdAt`, `updatedAt` (mesma coisa!)

---

## 📝 Modelos Atualizados

Todos os modelos foram convertidos para Sequelize:

✅ `User.js` - Com hash de senha e JWT  
✅ `Product.js` - Com validações  
✅ `Order.js` - Com relacionamentos  
✅ `OrderItem.js` - Itens do pedido  
✅ `Address.js` - Com validação de CEP  
✅ `PaymentMethod.js` - Com criptografia  
✅ `Review.js` - Com atualização de rating  
✅ `Favorite.js` - Produtos favoritos  
✅ `Coupon.js` - Cupons de desconto  
✅ `Notification.js` - Notificações  
✅ `RefreshToken.js` - Tokens de refresh  

---

## 🚀 Como Usar

### Criar primeiro usuário

```bash
# Inicie o servidor
cd server
npm run dev

# Em outro terminal, teste a API
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@test.com","password":"Senha@123"}'
```

### Ver o banco de dados

Você pode usar ferramentas como:
- **DB Browser for SQLite** - https://sqlitebrowser.org/
- **VS Code Extension** - SQLite Viewer
- **DBeaver** - https://dbeaver.io/

Abra o arquivo: `server/database.sqlite`

---

## 🔍 Verificar Tabelas

Após iniciar o servidor, você verá no console:

```
✅ SQLite Database Connected
✅ Database synchronized
Executing (default): CREATE TABLE IF NOT EXISTS `users` ...
Executing (default): CREATE TABLE IF NOT EXISTS `products` ...
...
🚀 Server running on port 5000
```

---

## 💾 Backup do Banco

Para fazer backup, basta copiar o arquivo:

```bash
copy server\database.sqlite server\database.backup.sqlite
```

---

## 🔄 Resetar Banco de Dados

Se quiser começar do zero:

```bash
# Pare o servidor (Ctrl+C)
# Delete o arquivo do banco
del server\database.sqlite

# Inicie novamente
npm run dev
# Todas as tabelas serão recriadas vazias
```

---

## ⚡ Vantagens para Desenvolvimento

1. **Sem dependências externas** - Não precisa instalar MongoDB
2. **Rápido** - SQLite é muito rápido para desenvolvimento
3. **Simples** - Um único arquivo
4. **Portável** - Fácil compartilhar com equipe
5. **Versionável** - Pode commitar o .sqlite no git (para testes)

---

## 📊 Comparação

| Recurso | MongoDB | SQLite |
|---------|---------|--------|
| Instalação | Precisa instalar | Não precisa |
| Configuração | URI de conexão | Automático |
| Arquivo | Múltiplos arquivos | Um arquivo |
| Performance | Excelente | Ótima para dev |
| Escalabilidade | Alta | Média |
| Ideal para | Produção | Desenvolvimento |

---

## ✅ Tudo Funciona Igual!

Todas as funcionalidades continuam funcionando:
- ✅ Autenticação JWT
- ✅ OAuth (Google, Facebook)
- ✅ 2FA
- ✅ Upload de arquivos
- ✅ Validações
- ✅ Relacionamentos
- ✅ Todas as APIs

A única diferença é que agora é **mais fácil de usar**!

---

## 🎉 Pronto!

Agora você tem um backend completo com SQLite que:
- Não precisa instalar nada além do Node.js
- Cria o banco automaticamente
- Funciona imediatamente
- É fácil de fazer backup
- É perfeito para desenvolvimento

**Basta rodar `npm install` e `npm run dev`!**
