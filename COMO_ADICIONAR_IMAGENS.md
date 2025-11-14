# 📸 Como Adicionar Imagens Locais

## ✅ Solução Atual (Funcionando)

Atualmente o app está usando imagens do **Unsplash** (serviço gratuito de imagens) que funcionam perfeitamente sem configuração adicional.

## 🖼️ Para Usar Suas Próprias Imagens

### Opção 1: Pasta Public (Recomendado)

1. **Crie a estrutura de pastas:**
```
projeto-integrador/
  └── public/
      └── images/
          ├── burger.png
          ├── pizza.png
          └── sandwich.png
```

2. **Copie suas imagens** para `public/images/`

3. **No código, use o caminho:**
```jsx
image: '/images/burger.png'  // Sempre comece com /
```

### Opção 2: Pasta Src (Com Import)

1. **Crie a estrutura:**
```
projeto-integrador/
  └── src/
      └── assets/
          └── images/
              ├── burger.png
              ├── pizza.png
              └── sandwich.png
```

2. **Importe no topo do arquivo:**
```jsx
import burgerImg from '../assets/images/burger.png'
import pizzaImg from '../assets/images/pizza.png'
import sandwichImg from '../assets/images/sandwich.png'
```

3. **Use as variáveis:**
```jsx
const newItems = [
  { id: 1, name: 'X-Burger', price: 24.00, image: burgerImg },
  // ...
]
```

## 🎯 Formatos Suportados

- ✅ PNG (.png)
- ✅ JPG/JPEG (.jpg, .jpeg)
- ✅ WebP (.webp)
- ✅ SVG (.svg)
- ✅ GIF (.gif)

## 📏 Tamanhos Recomendados

### Para melhor performance:

**Itens Pequenos (newItems):**
- Tamanho: 300x300px
- Formato: WebP ou JPG
- Qualidade: 80%

**Itens Grandes (popularItems, sandwiches):**
- Tamanho: 800x600px
- Formato: WebP ou JPG
- Qualidade: 85%

## 🔧 Converter Suas Imagens

### Online (Gratuito):
1. **TinyPNG** - https://tinypng.com/
   - Reduz tamanho sem perder qualidade
   
2. **Squoosh** - https://squoosh.app/
   - Converte para WebP
   - Redimensiona

### Exemplo de Conversão:
```
Imagem original: 2000x1500px, 1.5MB
Após otimização: 800x600px, 150KB
Economia: 90%!
```

## 🚀 Como Substituir no Código

### HomePage.jsx:
```jsx
const newItems = [
  { id: 1, name: 'X-Burger Especial', price: 24.00, image: '/images/burger.png' },
  { id: 2, name: 'X-Frango', price: 18.00, image: '/images/burger.png' },
  { id: 3, name: 'X-Bacon', price: 22.00, image: '/images/burger.png' }
]

const popularItems = [
  { id: 4, name: 'Pizza de Frango', price: 45.00, image: '/images/pizza.png', description: '...' },
  // ...
]

const sandwiches = [
  { id: 7, name: 'Passaporte de Frango', price: 24.00, image: '/images/sandwich.png', description: '...' },
  // ...
]
```

## ⚠️ Problemas Comuns

### Imagem não aparece?

1. **Verifique o caminho:**
   - ✅ Correto: `/images/burger.png`
   - ❌ Errado: `./images/burger.png`
   - ❌ Errado: `../images/burger.png`

2. **Verifique o nome do arquivo:**
   - Deve ser exatamente igual (case-sensitive)
   - `burger.png` ≠ `Burger.png`

3. **Reinicie o servidor:**
   ```bash
   # Pare o servidor (Ctrl+C)
   npm run dev
   ```

4. **Limpe o cache:**
   ```bash
   # No navegador: Ctrl+Shift+R (hard refresh)
   ```

## 📱 Imagens das Fotos que Você Enviou

As 3 fotos que você enviou são:
1. **Burger** - Hambúrguer com fundo azul
2. **Pizza** - Pizza com queijo
3. **Sandwich** - Passaporte recheado

Para usá-las:
1. Salve as imagens como:
   - `burger.png`
   - `pizza.png`
   - `sandwich.png`

2. Coloque em `public/images/`

3. O código já está pronto para usar!

## 🎨 Dica Extra: Placeholder

Se uma imagem não carregar, você pode adicionar um placeholder:

```jsx
<img 
  src={item.image} 
  alt={item.name}
  onError={(e) => {
    e.target.src = 'https://via.placeholder.com/300x300?text=Sem+Imagem'
  }}
/>
```

---

**Atualmente usando:** Imagens do Unsplash (funcionando perfeitamente!)
**Para trocar:** Siga as instruções acima 👆
