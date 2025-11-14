# 🎨 Tailwind CSS - Guia de Responsividade

## ✅ Configuração Completa

### Instalado:
- ✅ Tailwind CSS v3.4.0
- ✅ PostCSS
- ✅ Autoprefixer

### Arquivos Criados:
- `tailwind.config.js` - Configuração do Tailwind
- `postcss.config.js` - Configuração do PostCSS
- `src/index.css` - Atualizado com diretivas Tailwind

## 📱 Breakpoints Responsivos

O Tailwind usa os seguintes breakpoints:

```css
sm: 640px   /* Tablets pequenos */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Telas grandes */
```

### Como Usar:

```jsx
// Mobile first - sem prefixo
className="text-sm"

// Tablet e acima
className="sm:text-base"

// Desktop e acima
className="md:text-lg"

// Exemplo completo
className="text-sm sm:text-base md:text-lg lg:text-xl"
```

## 🎨 Classes Personalizadas

### Cores:
```jsx
bg-primary     // #FF7622 (laranja)
bg-dark        // #121223 (azul escuro)
text-primary
text-dark
text-gray-dark // #666666
```

### Componentes Reutilizáveis:
```jsx
.btn-primary   // Botão primário responsivo
.card          // Card com padding responsivo
.input-field   // Input com padding responsivo
.header-dark   // Header escuro responsivo
.scrollbar-hide // Esconde scrollbar
```

## 📄 Páginas Convertidas

### HomePage ✅
**Responsividade implementada:**
- ✅ Header com ícones responsivos (24px mobile, 28px desktop)
- ✅ Texto adaptável (text-sm sm:text-base)
- ✅ Padding responsivo (px-4 sm:px-6)
- ✅ Cards de produtos com tamanhos adaptativos
- ✅ Scroll horizontal sem barra visível
- ✅ Espaçamentos responsivos (gap-3 sm:gap-4)
- ✅ Hover effects em desktop

**Breakpoints usados:**
- Mobile (< 640px): Layout compacto
- Tablet (≥ 640px): Elementos maiores, mais espaçamento
- Desktop (≥ 768px): Máximo de 480px de largura centralizado

## 🔧 Classes Tailwind Mais Usadas

### Layout:
```jsx
flex              // Display flex
items-center      // Align items center
justify-between   // Justify content space-between
gap-3 sm:gap-4   // Gap responsivo
max-w-app        // Largura máxima 480px
mx-auto          // Margin horizontal auto (centralizar)
```

### Espaçamento:
```jsx
p-4 sm:p-5       // Padding responsivo
px-4 sm:px-6     // Padding horizontal
py-3 sm:py-4     // Padding vertical
mb-4 sm:mb-6     // Margin bottom responsivo
space-y-4        // Espaço vertical entre filhos
```

### Tipografia:
```jsx
text-sm sm:text-base  // Tamanho de fonte responsivo
font-bold             // Peso da fonte
text-primary          // Cor do texto
line-clamp-2          // Limitar a 2 linhas
```

### Cores e Backgrounds:
```jsx
bg-white          // Fundo branco
bg-primary        // Fundo laranja
text-dark         // Texto escuro
hover:bg-gray-100 // Hover state
```

### Bordas e Sombras:
```jsx
rounded-xl        // Border radius grande
rounded-2xl       // Border radius extra grande
rounded-full      // Border radius circular
shadow-sm         // Sombra pequena
hover:shadow-md   // Sombra no hover
```

### Transições:
```jsx
transition-colors    // Transição de cores
transition-transform // Transição de transform
hover:scale-105     // Aumentar no hover
hover:underline     // Sublinhado no hover
```

## 🎯 Exemplo Prático

### Antes (CSS inline):
```jsx
<div style={{
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
  padding: '16px'
}}>
```

### Depois (Tailwind):
```jsx
<div className="flex justify-between items-center mb-5 p-4 sm:mb-6 sm:p-6">
```

## 📱 Testando Responsividade

### No Navegador:
1. Abra DevTools (F12)
2. Clique no ícone de dispositivo móvel (Ctrl+Shift+M)
3. Teste diferentes tamanhos:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1024px+)

### Breakpoints de Teste:
- **375px** - iPhone pequeno
- **390px** - iPhone padrão
- **640px** - Tablet pequeno (sm)
- **768px** - Tablet (md)
- **1024px** - Desktop (lg)

## 🚀 Próximos Passos

Para converter outras páginas:

1. **Substituir estilos inline por classes Tailwind**
2. **Adicionar breakpoints responsivos (sm:, md:, lg:)**
3. **Usar classes personalizadas (.btn-primary, .card)**
4. **Testar em diferentes tamanhos de tela**

### Páginas a Converter:
- [ ] CartPage
- [ ] CheckoutPage
- [ ] ProfilePage
- [ ] EditProfilePage
- [ ] MyAddressPage
- [ ] AddAddressPage
- [ ] MyOrdersPage
- [ ] PaymentMethodsPage
- [ ] AddCardPage
- [ ] FoodDetailsPage
- [ ] NotificationsPage
- [ ] HelpPage
- [ ] LoginPage
- [ ] RegisterPage

## 💡 Dicas

1. **Mobile First**: Comece sem prefixo, adicione sm:, md: para telas maiores
2. **Use max-w-app**: Limita largura em 480px para manter layout mobile
3. **Espaçamentos consistentes**: Use múltiplos de 4 (4, 8, 12, 16, 20, 24)
4. **Hover apenas em desktop**: Use hover: apenas quando fizer sentido
5. **Teste sempre**: Verifique em mobile e desktop

## 📚 Documentação

- [Tailwind CSS](https://tailwindcss.com/docs)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Customization](https://tailwindcss.com/docs/configuration)

---

**Desenvolvido com Tailwind CSS 3.4** 🎨
