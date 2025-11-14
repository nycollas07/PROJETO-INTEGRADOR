# 📱 Guia de Instalação - Food Delivery App

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 14 ou superior)
- **npm** (vem com o Node.js)

Para verificar se estão instalados:
```bash
node --version
npm --version
```

## Passo a Passo

### 1. Instalar Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

Este comando irá instalar todas as dependências necessárias:
- React
- React Router DOM
- Lucide React (ícones)
- React Scripts

### 2. Configurar Variáveis de Ambiente (Opcional)

Se você quiser configurar o Google OAuth:

1. Copie o arquivo `.env.example` para `.env`:
```bash
copy .env.example .env
```

2. Edite o arquivo `.env` e adicione seu Google Client ID

### 3. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

O aplicativo será aberto automaticamente no navegador em:
```
http://localhost:3000
```

> **Nota:** Estamos usando Vite, que é muito mais rápido que Create React App!

### 4. Testar o Aplicativo

O app iniciará na tela de splash e redirecionará para o login após 2 segundos.

**Credenciais de teste:**
- Qualquer email válido (ex: teste@email.com)
- Senha com pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e caractere especial
- Exemplo: `Teste@123`

## 🎯 Navegação do App

1. **Splash Screen** → Redireciona para Login
2. **Login** → Pode fazer login ou ir para Cadastro
3. **Home** → Página principal com produtos
4. **Menu (☰)** → Acessa o Perfil
5. **Perfil** → Acessa todas as funcionalidades

## 🔧 Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Criar build de produção
npm run build

# Preview do build de produção
npm run preview

# Limpar cache (se houver problemas)
npm cache clean --force
```

## 📱 Visualização Mobile

Para melhor experiência, abra as ferramentas de desenvolvedor do navegador:

1. Pressione `F12` ou `Ctrl+Shift+I`
2. Clique no ícone de dispositivo móvel (ou `Ctrl+Shift+M`)
3. Selecione um dispositivo móvel (ex: iPhone 12, Samsung Galaxy S20)

## ❗ Solução de Problemas

### Erro: "npm não é reconhecido"
- Reinstale o Node.js do site oficial: https://nodejs.org/

### Erro: "Port 3000 already in use"
- Feche outros servidores React ou use outra porta:
```bash
set PORT=3001 && npm start
```

### Erro ao instalar dependências
- Limpe o cache e reinstale:
```bash
npm cache clean --force
rmdir /s /q node_modules
npm install
```

### Página em branco
- Verifique o console do navegador (F12)
- Certifique-se de que todas as dependências foram instaladas

## 🎨 Personalização

### Alterar Cores

Edite o arquivo `src\index.css`:

```css
:root {
  --primary-color: #FF7622;  /* Cor principal */
  --dark-color: #121223;     /* Cor escura */
}
```

### Adicionar Novos Produtos

Edite o arquivo `src\pages\HomePage.js` e adicione itens aos arrays:
- `newItems`
- `popularItems`
- `sandwiches`

## 📞 Suporte

Se encontrar algum problema, verifique:
1. Se todas as dependências foram instaladas corretamente
2. Se a versão do Node.js é compatível
3. Se não há erros no console do navegador

## 🚀 Próximos Passos

Após instalar e testar:
1. Explore todas as páginas do app
2. Teste as validações de formulário
3. Personalize cores e conteúdo
4. Adicione suas próprias imagens de produtos
5. Integre com um backend real (opcional)

---

**Desenvolvido com ❤️ usando React**
