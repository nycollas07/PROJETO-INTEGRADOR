# 📋 Funcionalidades Detalhadas

## 🔐 Autenticação

### Login (LoginPage)
- **Validações:**
  - Email: Formato válido (exemplo@email.com)
  - Senha: Mínimo 8 caracteres com maiúscula, minúscula, número e caractere especial
- **Recursos:**
  - Login com email/senha
  - Login social (Facebook, Google, Apple)
  - Link para recuperação de senha
  - Link para cadastro
- **Regex usado:**
  ```javascript
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  ```

### Cadastro (RegisterPage)
- **Validações:**
  - Nome completo: Mínimo 2 caracteres, apenas letras
  - Email: Formato válido
  - Senha: Requisitos de segurança
- **Recursos:**
  - Formulário de cadastro completo
  - Validação em tempo real
  - Mensagens de erro específicas
  - Link para login

### Recuperação de Senha (ForgotPasswordPage)
- **Validações:**
  - Email: Formato válido
- **Recursos:**
  - Envio de link de recuperação
  - Feedback visual de sucesso
  - Redirecionamento automático

## 👤 Perfil

### Visualizar Perfil (ProfilePage)
- **Recursos:**
  - Foto de perfil
  - Nome e email do usuário
  - Menu de navegação:
    - Editar perfil
    - Meus endereços
    - Meus pedidos
    - Métodos de pagamento
    - Notificações
    - Segurança
    - Ajuda
  - Botão de logout

### Editar Perfil (EditProfilePage)
- **Validações:**
  - Nome: Apenas letras, mínimo 2 caracteres
  - Email: Formato válido
  - Telefone: Formato brasileiro (11) 98765-4321
- **Recursos:**
  - Upload de foto de perfil
  - Edição de dados pessoais
  - Validação em tempo real
- **Regex usado:**
  ```javascript
  phone: /^(\+55\s?)?(\(?\d{2}\)?\s?)?\d{4,5}-?\d{4}$/
  name: /^[a-zA-ZÀ-ÿ\s]{2,}$/
  ```

## 📍 Endereços

### Meus Endereços (MyAddressPage)
- **Recursos:**
  - Listagem de endereços salvos
  - Ícone de localização
  - Tipo de endereço (Casa, Trabalho, Outro)
  - Botão para adicionar novo endereço

### Adicionar Endereço (AddAddressPage)
- **Validações:**
  - CEP: Formato 00000-000
  - Campos obrigatórios
- **Recursos:**
  - Seleção de tipo de endereço
  - Formulário completo:
    - CEP
    - Rua
    - Número
    - Complemento
    - Bairro
    - Cidade
    - Estado
  - Validação de CEP
- **Regex usado:**
  ```javascript
  cep: /^\d{5}-?\d{3}$/
  ```

## 🛍️ Pedidos

### Meus Pedidos (MyOrdersPage)
- **Recursos:**
  - Abas: Em andamento / Histórico
  - Listagem de pedidos com:
    - Imagem do produto
    - Nome do produto
    - Nome do restaurante
    - Preço
  - Botão de rastreamento (para pedidos em andamento)
  - Mensagem quando não há pedidos

## 💳 Pagamentos

### Métodos de Pagamento (PaymentMethodsPage)
- **Recursos:**
  - Listagem de cartões salvos
  - Visual de cartão com gradiente
  - Número do cartão mascarado
  - Nome do titular
  - Botão para adicionar novo cartão

### Adicionar Cartão (AddCardPage)
- **Validações:**
  - Número do cartão: 16 dígitos
  - CVV: 3-4 dígitos
  - Data de validade: Formato MM/AA
  - Nome: Obrigatório
- **Recursos:**
  - Preview visual do cartão
  - Formatação automática:
    - Número: 1234 5678 9012 3456
    - Data: MM/AA
  - Validação em tempo real
  - Cartão com gradiente laranja
- **Regex usado:**
  ```javascript
  cardNumber: /^\d{16}$/
  cvv: /^\d{3,4}$/
  expiryDate: /^(0[1-9]|1[0-2])\/\d{2}$/
  ```

## 🏠 Home & Produtos

### Home (HomePage)
- **Recursos:**
  - Header com:
    - Seleção de endereço de entrega
    - Menu hambúrguer
  - Barra de busca
  - Seções de produtos:
    - Peça de novo (scroll horizontal)
    - Os mais pedidos
    - Sanduíches
  - Cards de produtos com:
    - Imagem
    - Nome
    - Descrição
    - Preço
  - Link "Mostrar todos" em cada seção

### Detalhes do Produto (FoodDetailsPage)
- **Recursos:**
  - Imagem grande do produto
  - Nome e descrição detalhada
  - Campo de observações (textarea)
  - Preço total calculado
  - Controle de quantidade:
    - Botões + e -
    - Display da quantidade
    - Cálculo automático do total
  - Botão adicionar ao carrinho
  - Botão voltar

## 🎨 Design System

### Cores
```css
--primary-color: #FF7622  /* Laranja principal */
--dark-color: #121223     /* Azul escuro */
--white: #ffffff
--gray-light: #f5f5f5
--gray-medium: #e0e0e0
--gray-dark: #666666
```

### Tipografia
- **Fonte:** Sen (Google Fonts)
- **Pesos:** 400 (Regular), 700 (Bold), 800 (ExtraBold)

### Componentes Reutilizáveis

#### Botão Primário
```css
.btn-primary {
  background: #FF7622;
  color: white;
  border-radius: 10px;
  padding: 16px;
  font-weight: 700;
}
```

#### Input Group
```css
.input-group {
  label: uppercase, 14px, bold
  input: 15px padding, border-radius 10px
  error-message: red, 12px
}
```

#### Card
```css
.card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
```

## 🔄 Fluxo de Navegação

```
Splash (2s)
  ↓
Login
  ├→ Cadastro
  ├→ Esqueci Senha
  └→ Home
      ├→ Produto Detalhes
      └→ Menu (Perfil)
          ├→ Editar Perfil
          ├→ Meus Endereços
          │   └→ Adicionar Endereço
          ├→ Meus Pedidos
          ├→ Métodos Pagamento
          │   └→ Adicionar Cartão
          └→ Logout → Login
```

## ✅ Validações Implementadas

| Campo | Regex | Mensagem de Erro |
|-------|-------|------------------|
| Email | `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/` | "Email inválido" |
| Senha | `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/` | "Senha deve conter maiúscula, minúscula, número e caractere especial" |
| Nome | `/^[a-zA-ZÀ-ÿ\s]{2,}$/` | "Nome inválido" |
| Telefone | `/^(\+55\s?)?(\(?\d{2}\)?\s?)?\d{4,5}-?\d{4}$/` | "Telefone inválido" |
| CEP | `/^\d{5}-?\d{3}$/` | "CEP inválido" |
| Cartão | `/^\d{16}$/` | "Número do cartão inválido" |
| CVV | `/^\d{3,4}$/` | "CVV inválido" |
| Validade | `/^(0[1-9]|1[0-2])\/\d{2}$/` | "Data inválida (MM/AA)" |

## 🎯 Recursos Especiais

### Formatação Automática
- **Cartão:** Adiciona espaços a cada 4 dígitos
- **Data:** Adiciona barra após o mês (MM/AA)
- **Telefone:** Aceita vários formatos

### Feedback Visual
- Bordas vermelhas em campos com erro
- Mensagens de erro específicas
- Botões desabilitados quando inválido
- Animações suaves de transição

### Responsividade
- Design mobile-first
- Largura máxima: 480px
- Scroll horizontal para listas
- Touch-friendly (botões grandes)

### Acessibilidade
- Labels descritivos
- Placeholders informativos
- Mensagens de erro claras
- Contraste adequado de cores
