# Food Delivery App - Mobile

Aplicativo de delivery de comida desenvolvido em React com design mobile-first.

## 🎨 Design

- **Cores principais:**
  - Primária: `#FF7622` (Laranja)
  - Secundária: `#121223` (Azul escuro)
- **Fonte:** Sen (Google Fonts)

## 🚀 Funcionalidades

### Autenticação
- ✅ Login com validação de email e senha
- ✅ Cadastro de novo usuário
- ✅ Recuperação de senha
- ✅ Login social (Facebook, Google, Apple)
- ✅ Validação com Regex

### Perfil
- ✅ Visualização de perfil
- ✅ Edição de dados pessoais
- ✅ Upload de foto de perfil

### Endereços
- ✅ Listagem de endereços
- ✅ Adicionar novo endereço
- ✅ Validação de CEP

### Pedidos
- ✅ Visualizar pedidos em andamento
- ✅ Histórico de pedidos
- ✅ Rastreamento de pedidos

### Pagamentos
- ✅ Gerenciar cartões de crédito
- ✅ Adicionar novo cartão
- ✅ Validação de dados do cartão

### Home & Produtos
- ✅ Busca de produtos
- ✅ Categorias de produtos
- ✅ Detalhes do produto
- ✅ Adicionar ao carrinho
- ✅ Controle de quantidade
- ✅ Observações do pedido

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🛠️ Tecnologias

- React 18
- Vite (Build tool ultra-rápido)
- React Router DOM
- Lucide React (ícones)
- CSS3 (Flexbox, Grid)
- Validação com Regex

## 📱 Páginas

1. **Splash** - Tela inicial com logo
2. **Login** - Autenticação de usuário
3. **Registro** - Cadastro de novo usuário
4. **Esqueci a senha** - Recuperação de senha
5. **Home** - Página principal com produtos
6. **Detalhes do produto** - Informações e adicionar ao carrinho
7. **Perfil** - Dados do usuário
8. **Editar perfil** - Atualizar informações
9. **Meus endereços** - Gerenciar endereços
10. **Adicionar endereço** - Cadastrar novo endereço
11. **Meus pedidos** - Histórico e pedidos ativos
12. **Métodos de pagamento** - Gerenciar cartões
13. **Adicionar cartão** - Cadastrar novo cartão

## 🔐 Validações

Todas as validações são feitas com Regex:

- **Email:** Formato válido de email
- **Senha:** Mínimo 8 caracteres, maiúscula, minúscula, número e caractere especial
- **Telefone:** Formato brasileiro (11) 98765-4321
- **CEP:** Formato 00000-000
- **Cartão:** 16 dígitos
- **CVV:** 3-4 dígitos
- **Data de validade:** MM/AA

## 📝 Estrutura de Pastas

```
src/
├── assets/          # Imagens e SVGs
├── pages/           # Componentes de páginas
├── utils/           # Funções utilitárias (validação)
├── App.js           # Componente principal
├── App.css          # Estilos globais
└── index.js         # Ponto de entrada
```

## 🎯 Próximos Passos

- [ ] Integração com API backend
- [ ] Implementar autenticação real com Google OAuth
- [ ] Adicionar carrinho de compras persistente
- [ ] Implementar sistema de notificações
- [ ] Adicionar animações e transições
- [ ] Testes unitários e de integração

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.
