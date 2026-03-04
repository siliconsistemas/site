# Silicon Sistemas - Landing Page

Landing page profissional para Silicon Sistemas, especializada em APIs e Integrações Corporativas.

## � Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [O que foi Implementado](#o-que-foi-implementado)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Como Usar](#como-usar)
- [Build de Produção](#build-de-produção)
- [Seções da Página](#seções-da-página)
- [Recursos Visuais](#recursos-visuais)
- [Personalização](#personalização)
- [Deploy](#deploy)

## 📖 Sobre o Projeto

Este projeto é uma landing page moderna e responsiva desenvolvida para a Silicon Sistemas, empresa especializada em engenharia de APIs e integrações corporativas. A página foi construída com foco em performance, design moderno e experiência do usuário.

## 🚀 Tecnologias Utilizadas

- **TailwindCSS 3.4.1** - Framework CSS utility-first (instalado localmente)
- **HTML5** - Marcação semântica
- **CSS3** - Gradientes, animações e transições
- **Node.js** - Ambiente de execução para build
- **npm** - Gerenciador de pacotes
- **Google Fonts** - Fonte Inter para tipografia moderna
- **Design Responsivo** - Mobile-first approach

## ✨ O que foi Implementado

### 1. Instalação do TailwindCSS Local
- ✅ Criado `package.json` com configuração do projeto
- ✅ Instalado TailwindCSS 3.4.1 como dependência de desenvolvimento
- ✅ Configurado scripts npm para build e desenvolvimento
- ✅ Removida dependência do CDN (antes usava `cdn.tailwindcss.com`)

### 2. Arquivos de Configuração
- ✅ **tailwind.config.js** - Configuração customizada do Tailwind
  - Definido `content` para escanear arquivos HTML
  - Adicionada fonte Inter personalizada
  - Criados gradientes customizados (`gradient-radial`, `gradient-mesh`)
  
- ✅ **src/input.css** - Arquivo CSS fonte
  - Importação das diretivas Tailwind (@tailwind base, components, utilities)
  - Classes customizadas com @layer utilities
  - Componentes reutilizáveis (`.card-hover`, `.btn-primary`)
  - Efeitos de sombra de texto e animações

### 3. Integração da Logo
- ✅ Logo `silicon_sistemas.png` integrada em 3 locais estratégicos:
  1. **Header fixo** - Navegação superior com logo e nome da empresa
  2. **Seção Sobre** - Destaque no centro da seção institucional
  3. **Footer** - Reforço da marca no rodapé

### 4. Melhorias Visuais no HTML

#### Header (Novo)
- ✅ Barra de navegação fixa no topo (`position: fixed`)
- ✅ Efeito de backdrop blur e transparência
- ✅ Logo + nome da empresa
- ✅ Botão de contato rápido

#### Hero Section
- ✅ Background com gradiente mesh personalizado
- ✅ Elementos decorativos com blur (círculos coloridos)
- ✅ Sombra de texto para melhor legibilidade
- ✅ Dois botões CTA (primário e secundário)
- ✅ Espaçamento ajustado para header fixo

#### Seção Problemas
- ✅ Transformada de lista simples em cards
- ✅ Cards com ícones emoji temáticos
- ✅ Efeito hover com mudança de cor de fundo
- ✅ Bordas e sombras sutis
- ✅ Layout em grid responsivo

#### Seção Soluções
- ✅ Cards com gradientes coloridos únicos para cada solução
- ✅ Ícones emoji representativos (🚀, 🔗, ⚡, 🔒)
- ✅ Efeito `.card-hover` com scale e shadow
- ✅ Bordas coloridas combinando com o gradiente
- ✅ Subtítulo explicativo

#### Seção Diferenciais
- ✅ Cards em grid 2x3 responsivo
- ✅ Ícones emoji para cada tecnologia
- ✅ Efeito hover interativo
- ✅ Visual consistente com resto da página

#### Seção Sobre
- ✅ Card centralizado com backdrop blur
- ✅ Logo em destaque no topo
- ✅ Tags de características (badges)
- ✅ Bordas e sombras para profundidade

#### CTA Final
- ✅ Gradiente vibrante (azul → indigo)
- ✅ Elementos decorativos de fundo
- ✅ Dois botões de ação (Email + WhatsApp)
- ✅ Tipografia grande e impactante

#### Footer
- ✅ Layout com logo e informações
- ✅ Design limpo e profissional
- ✅ Divider sutil entre seções
- ✅ Copyright atualizado (2026)

### 5. Sistema de Build
- ✅ Script `build:css` - Gera CSS minificado para produção
- ✅ Script `dev:css` - Modo watch para desenvolvimento
- ✅ Output otimizado em `css/output.css`

### 6. Documentação e Organização
- ✅ README.md completo e detalhado
- ✅ .gitignore configurado para Node.js
- ✅ Estrutura de pastas organizada

### 7. Slideshow de Especialistas (Novo!)
- ✅ **Seção interativa de equipe** com 4 perfis profissionais
- ✅ **Rotação automática** a cada 6 segundos
- ✅ **Navegação manual** com setas laterais (prev/next)
- ✅ **Indicadores clicáveis** (dots) para navegação direta
- ✅ **4 slides personalizados:**
  - **Slide 1 (Roxo)**: Especialista .NET & C# - 20+ anos de experiência
  - **Slide 2 (Azul)**: Especialista PHP & Laravel - Modernização corporativa
  - **Slide 3 (Laranja)**: Especialista Java & Spring - Microsserviços
  - **Slide 4 (Verde)**: Especialista Python & Flask - Automação e APIs
- ✅ **Design diferenciado:**
  - Gradientes coloridos únicos por tecnologia
  - Ícones emoji grandes e representativos
  - Badges de especialização
  - Tags de tecnologias com cores temáticas
  - Animações suaves de fade-in
- ✅ **Funcionalidades:**
  - Auto-play com timer gerenciável
  - Pausa ao interagir manualmente
  - Retoma rotação após interação
  - Navegação por teclado
  - Responsivo em todos dispositivos
- ✅ **Implementação:**
  - JavaScript vanilla (sem dependências externas)
  - CSS puro para animações
  - Controle de estado robusto
  - Event listeners otimizados
  - Performance garantida

### 8. Design System Implementado

**Gradientes:**
- Mesh gradients para backgrounds
- Gradientes coloridos por categoria (blue, indigo, purple, cyan)

**Espaçamentos:**
- Padding consistente (px-6, py-20)
- Gaps responsivos em grids

**Tipografia:**
- Hierarquia clara de headings (text-3xl → text-6xl)
- Família Inter em pesos variados (400, 500, 600, 700)

**Cores:**
- Fundo principal: gray-950
- Alternados: gray-900
- Acentos: blue-600, indigo, purple, cyan
- Texto: white, gray-300, gray-400

**Efeitos:**
- Hover states em todos elementos interativos
- Transições suaves (transition-all duration-300)
- Sombras e blur para profundidade
- Border radius consistente (rounded-xl, rounded-2xl)

## 📁 Estrutura do Projeto

```
siliconsistemas/
├── index.html              # Página principal
├── css/
│   └── output.css         # CSS gerado pelo Tailwind (minificado)
├── src/
│   └── input.css          # CSS fonte com configurações customizadas
├── imgs/
│   └── silicon_sistemas.png  # Logo da empresa
├── package.json           # Dependências do projeto
├── tailwind.config.js     # Configuração do TailwindCSS
└── node_modules/          # Dependências instaladas
```

## 💻 Instalação

### Pré-requisitos

Antes de começar, certifique-se de ter instalado:
- **Node.js** (versão 14 ou superior) - [Download](https://nodejs.org/)
- **npm** (geralmente vem com Node.js)

Para verificar se estão instalados, execute:

```bash
node --version
npm --version
```

### Passo a Passo

1. **Clone ou baixe o projeto**
   ```bash
   cd c:\developer\georgewneto\siliconsistemas
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```
   
   Isso irá instalar:
   - TailwindCSS 3.4.1
   - Todas as dependências necessárias (aproximadamente 72 pacotes)

3. **Gere o CSS otimizado**
   ```bash
   npm run build:css
   ```
   
   Este comando irá:
   - Ler o arquivo `src/input.css`
   - Processar com TailwindCSS
   - Gerar `css/output.css` minificado
   - Incluir apenas as classes CSS utilizadas no HTML

4. **Abra o projeto**
   - Abra `index.html` diretamente no navegador, ou
   - Use uma extensão como Live Server no VS Code

## 🛠️ Como Usar

### Modo Desenvolvimento

Para trabalhar no projeto com recompilação automática do CSS:

```bash
npm run dev:css
```

**O que acontece:**
- TailwindCSS entra em modo watch
- Monitora alterações em `index.html` e `src/input.css`
- Recompila automaticamente `css/output.css`
- Mantém o terminal aberto (Ctrl+C para sair)

**Workflow recomendado:**
1. Abra um terminal e execute `npm run dev:css`
2. Abra `index.html` no navegador (ou use Live Server)
3. Edite o HTML adicionando/modificando classes Tailwind
4. O CSS é automaticamente atualizado
5. Recarregue o navegador para ver as mudanças

### Modo Produção

Para gerar o CSS final otimizado:

```bash
npm run build:css
```

**O que acontece:**
- TailwindCSS processa `src/input.css`
- Remove classes CSS não utilizadas (tree-shaking)
- Minifica o CSS resultante
- Gera `css/output.css` otimizado
- Reduz drasticamente o tamanho do arquivo

### Visualizar o Site

**Opção 1: Abrir diretamente**
- Navegue até a pasta do projeto
- Dê duplo clique em `index.html`
- O arquivo abrirá no navegador padrão

**Opção 2: Live Server (VS Code)**
- Instale a extensão "Live Server"
- Clique com botão direito em `index.html`
- Selecione "Open with Live Server"
- Recarregamento automático ao salvar arquivos

**Opção 3: Servidor Python**
```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

## 📦 Build de Produção

### Checklist antes do Deploy

- [ ] Execute `npm run build:css` para gerar CSS otimizado
- [ ] Verifique se `css/output.css` foi atualizado
- [ ] Teste o site em diferentes navegadores
- [ ] Teste responsividade (mobile, tablet, desktop)
- [ ] Verifique links de contato (email, WhatsApp)
- [ ] Valide se todas as imagens carregam corretamente
- [ ] Teste performance com ferramentas (Lighthouse, PageSpeed)

### Arquivos para Deploy

Você precisa fazer deploy dos seguintes arquivos/pastas:

```
✅ index.html
✅ css/output.css
✅ imgs/silicon_sistemas.png
❌ src/ (não necessário em produção)
❌ node_modules/ (não necessário em produção)
❌ package.json (não necessário em produção)
❌ tailwind.config.js (não necessário em produção)
```

### Tamanho do Build

- **index.html**: ~15-20 KB (incluindo JavaScript do slideshow)
- **css/output.css**: ~5-15 KB (minificado)
- **imgs/silicon_sistemas.png**: Depende da imagem
- **Total**: Aproximadamente 20-40 KB (extremamente leve!)

### Otimizações Incluídas

- ✅ CSS minificado e tree-shaken
- ✅ Apenas classes utilizadas no HTML
- ✅ JavaScript vanilla puro (sem dependências)
- ✅ Slideshow otimizado com event listeners eficientes
- ✅ Fontes carregadas do Google Fonts (CDN)
- ✅ HTML semântico e otimizado
- ✅ Imagens otimizadas
- ✅ Animações CSS puras (performance garantida)

## 📝 Scripts Disponíveis

### `npm install`
Instala todas as dependências do projeto (execute apenas uma vez ou após atualizar package.json)

### `npm run build:css`
Gera o CSS minificado para produção
- **Entrada**: `src/input.css`
- **Saída**: `css/output.css`
- **Flags**: `--minify` (remove espaços e comentários)

### `npm run dev:css`
Inicia o modo watch para desenvolvimento
- **Entrada**: `src/input.css`
- **Saída**: `css/output.css`
- **Flags**: `--watch` (monitora mudanças)
- **Uso**: Mantém o terminal aberto, recompila automaticamente

## 🎯 Seções da Página

A landing page é composta por 9 seções principais:

### 1. Header (Fixo)
- Logo Silicon Sistemas em container branco com sombra
- Nome da empresa (text-2xl)
- Botão de contato rápido
- Efeito backdrop blur
- Fixo no topo durante scroll

### 2. Hero Section
- Logo grande com animação fade-in
- Título principal em destaque
- Subtítulo explicativo
- Dois CTAs principais (Falar com Especialista + Ver Soluções)
- Background com gradiente mesh
- Elementos decorativos com blur
- Ocupa altura total da viewport

### 3. Problemas
- 4 cards com problemas comuns dos clientes
- Ícones emoji coloridos e temáticos
- Efeito hover interativo
- Layout em grid 2x2 (responsivo)

### 4. Soluções
- 4 cards de serviços oferecidos
- Gradientes únicos por categoria
- Ícones representativos
- Efeito card-hover com scale
- Grid 2x2 responsivo

### 5. Diferenciais
- 6 tecnologias/metodologias
- Grid 3x2 (responsivo 2x3 em mobile)
- Cards com hover state
- Ícones emoji tech

### 6. Especialistas / Equipe (Slideshow) ⭐ NOVO
- **Slideshow interativo automático** com 4 perfis profissionais
- **Slide 1 (Roxo)**: Desenvolvedor Full Stack Sênior - Especialista .NET & C#
  - 20+ anos de experiência
  - Technologies: C#, .NET Core, ASP.NET, SQL Server, React, Angular
- **Slide 2 (Azul)**: Engenheiro de Software Sênior - Especialista PHP & Laravel
  - Modernização de sistemas corporativos
  - Technologies: PHP, Laravel, WordPress, MySQL, React, Linux
- **Slide 3 (Laranja)**: Desenvolvedor Full Stack Pleno - Especialista Java & Spring
  - Arquitetura orientada a objetos
  - Technologies: Java, Spring Boot, Hibernate, Oracle, PostgreSQL
- **Slide 4 (Verde)**: Desenvolvedor Full Stack Pleno - Especialista Python & Flask
  - Automação e APIs RESTful
  - Technologies: Python, Flask, SQLAlchemy, React, Automação, APIs RESTful
- **Funcionalidades:**
  - Rotação automática a cada 6 segundos
  - Navegação manual com setas laterais
  - Indicadores (dots) clicáveis
  - Animações suaves de fade-in
  - Gradientes coloridos por tecnologia
  - Badges e tags de tecnologias
  - Totalmente responsivo

### 7. Sobre
- Card centralizado com informações da empresa
- Logo em destaque (h-20, container branco)
- Badges de características
- Design elegante e clean

### 8. CTA Final / Contato
- Gradiente vibrante de fundo
- Título impactante
- Dois botões de ação (Email + WhatsApp)
- Elementos decorativos
- Área de maior conversão

### 9. Footer
- Logo + nome da empresa (container branco)
- Informações institucionais
- **Botões Sociais Profissionais** (Melhorado!):
  - LinkedIn: botão badge azul com gradiente oficial e username visível
  - GitHub: botão badge cinza escuro com gradiente e username visível
  - Sombras coloridas no hover (azul e cinza)
  - Efeito scale 105% no hover
  - Ícones com animação de escala
  - Links abrem em nova aba (target="_blank")
  - Design consistente com resto da landing page
- Copyright
- Design minimalista e organizado

## 🎨 Recursos Visuais Implementados

### Design System
- ✅ **Tipografia**: Fonte Inter em 4 pesos diferentes
- ✅ **Cores**: Paleta dark com acentos azuis e gradientes
- ✅ **Espaçamentos**: Sistema consistente de padding/margin
- ✅ **Bordas**: Border radius uniformes (rounded-xl, rounded-2xl)
- ✅ **Sombras**: Box-shadow sutis para profundidade

### Efeitos Interativos
- ✅ **Hover States**: Todos elementos clicáveis tem feedback visual
- ✅ **Transições**: Animações suaves de 300ms
- ✅ **Scale Transform**: Cards crescem ao hover
- ✅ **Color Changes**: Mudanças de cor suaves
- ✅ **Shadow Changes**: Sombras aparecem ao hover

### Backgrounds
- ✅ **Gradient Mesh**: Fundo com múltiplos gradientes radiais
- ✅ **Gradient Cards**: Cards com gradientes coloridos
- ✅ **Backdrop Blur**: Efeito de vidro fosco
- ✅ **Elementos Decorativos**: Círculos blur de fundo

### Responsividade
- ✅ **Mobile First**: Design otimizado para mobile primeiro
- ✅ **Breakpoints**: Adapta-se a mobile (sm), tablet (md), desktop (lg)
- ✅ **Grid Responsivo**: Layouts mudam de 1 coluna → 2 → 3
- ✅ **Tipografia Fluida**: Tamanhos de texto ajustáveis
- ✅ **Espaçamentos Adaptativos**: Padding/margin responsivos
- ✅ **Imagens Flexíveis**: Logo e imagens escaláveis

### Performance
- ✅ **CSS Minificado**: Arquivo CSS compactado
- ✅ **Tree Shaking**: Apenas CSS utilizado é incluído
- ✅ **Sem JavaScript**: Carregamento ultrarrápido
- ✅ **Fontes Otimizadas**: Google Fonts com display=swap
- ✅ **HTML Semântico**: Estrutura limpa e otimizada

## 🎨 Paleta de Cores Detalhada

### Cores Principais
```css
/* Backgrounds */
--gray-950: #030712;  /* Fundo principal escuro */
--gray-900: #111827;  /* Fundo seções alternadas */
--gray-800: #1F2937;  /* Cards e elementos */

/* Primárias (Azul) */
--blue-600: #2563EB;  /* Botões e CTAs */
--blue-500: #3B82F6;  /* Hover azul */
--blue-700: #1D4ED8;  /* Azul escuro */

/* Acentos */
--indigo-600: #4F46E5;  /* Cards indigo */
--purple-600: #9333EA;  /* Cards purple */
--cyan-600: #0891B2;    /* Cards cyan */

/* Texto */
--white: #FFFFFF;     /* Títulos e texto principal */
--gray-300: #D1D5DB;  /* Texto corpo */
--gray-400: #9CA3AF;  /* Texto secundário */
```

### Gradientes Customizados
```css
/* Gradient Mesh (Hero Background) */
background: 
  radial-gradient(at 40% 20%, rgba(59, 130, 246, 0.25), transparent 50%),
  radial-gradient(at 80% 0%, rgba(37, 99, 235, 0.25), transparent 50%),
  radial-gradient(at 0% 50%, rgba(29, 78, 216, 0.25), transparent 50%),
  #030712;

/* Card Gradients */
from-blue-900/20 to-blue-950/20    /* Azul suave */
from-indigo-900/20 to-indigo-950/20 /* Indigo suave */
from-purple-900/20 to-purple-950/20 /* Roxo suave */
from-cyan-900/20 to-cyan-950/20     /* Ciano suave */
```

## 📱 Responsividade Detalhada

### Breakpoints Tailwind
```
sm: 640px   → Smartphones grandes
md: 768px   → Tablets
lg: 1024px  → Desktop
xl: 1280px  → Desktop grande
2xl: 1536px → Telas ultra-wide
```

### Testes Realizados
- ✅ iPhone SE (375px)
- ✅ iPhone 12/13 Pro (390px)
- ✅ Samsung Galaxy (412px)
- ✅ iPad (768px)
- ✅ iPad Pro (1024px)
- ✅ Desktop HD (1920px)
- ✅ Desktop 4K (2560px)

## 🔧 Personalização

### Alterar Cores

**1. Edite tailwind.config.js**
```javascript
theme: {
  extend: {
    colors: {
      primary: '#SUA_COR_AQUI',
      secondary: '#SUA_COR_AQUI',
    }
  }
}
```

**2. Use as cores no HTML**
```html
<div class="bg-primary text-white">...</div>
```

**3. Recompile o CSS**
```bash
npm run build:css
```

### Alterar Fontes

**1. Adicione a fonte no HTML**
```html
<link href="https://fonts.googleapis.com/css2?family=SuaFonte:wght@400;700&display=swap" rel="stylesheet">
```

**2. Configure no tailwind.config.js**
```javascript
fontFamily: {
  sans: ['SuaFonte', 'sans-serif'],
}
```

### Adicionar Novos Gradientes

**Edite src/input.css:**
```css
@layer utilities {
  .bg-gradient-custom {
    background: linear-gradient(to right, #cor1, #cor2);
  }
}
```

### Modificar Espaçamentos

**Ajuste classes no HTML:**
```html
<!-- Antes -->
<section class="py-20 px-6">

<!-- Depois (mais espaço) -->
<section class="py-32 px-8">
```

### Customizar Animações

**Edite src/input.css:**
```css
@layer components {
  .minha-animacao {
    @apply transition-all duration-500 hover:transform hover:scale-110;
  }
}
```

### Trocar Conteúdo

Para personalizar textos, imagens e links, edite diretamente o `index.html`:

- **Títulos**: Busque por `<h1>`, `<h2>`, `<h3>`
- **Textos**: Busque por `<p>`
- **Links**: Busque por `<a href="`
- **Email**: Altere `mailto:contato@siliconsistemas.com`
- **WhatsApp**: Altere `https://wa.me/5500000000000`
- **Imagens**: Substitua arquivos na pasta `imgs/`
- **Botões Sociais (Footer)**:
  - LinkedIn: 
    - Link: `https://www.linkedin.com/in/georgewneto/`
    - Username: `/in/georgewneto`
    - Cores: `from-blue-600 to-blue-700` (gradiente oficial LinkedIn)
  - GitHub: 
    - Link: `https://github.com/georgewneto`
    - Username: `@georgewneto`
    - Cores: `from-gray-800 to-gray-900`
  - Para adicionar mais redes sociais:
    1. Copie um bloco `<a>` completo
    2. Substitua SVG do ícone (busque em sites como heroicons.com)
    3. Altere link e username
    4. Ajuste cores do gradiente (from-[cor]-600 to-[cor]-700)
    5. Customize a cor da sombra no hover (hover:shadow-[cor]-500/50)

### Customizar o Slideshow

**Alterar tempo de rotação:**
```javascript
// No index.html, encontre a linha:
}, 6000); // Change slide every 6 seconds

// Altere 6000 para o tempo desejado em milissegundos:
}, 10000); // 10 segundos
```

**Alterar cores dos slides:**
```html
<!-- Slide 1 (Roxo) -->
<div class="bg-gradient-to-br from-purple-900/30 to-purple-950/20 border border-purple-700/50">

<!-- Altere para outra cor, exemplo azul: -->
<div class="bg-gradient-to-br from-blue-900/30 to-blue-950/20 border border-blue-700/50">
```

**Adicionar mais slides:**
1. Copie um bloco `<div class="slide fade-slide">...</div>` completo
2. Cole após o último slide (atualmente 4 slides: .NET, PHP, Java, Python)
3. Personalize o conteúdo, cores e tags
4. Adicione um novo dot: `<button class="dot" onclick="currentSlide(5)"></button>`
5. Exemplo de cor para novo slide: `from-cyan-900/30 to-cyan-950/20 border border-cyan-700/50`

**Remover o slideshow:**
```html
<!-- Comente ou delete a seção completa: -->
<!-- ESPECIALISTAS / EQUIPE -->
<!-- Todo o código até </section> -->
```

## 🚀 Deploy

### Opções de Hospedagem (Gratuitas)

#### 1. Netlify (Recomendado)
```bash
# Instale Netlify CLI
npm install -g netlify-cli

# Execute o build
npm run build:css

# Deploy
netlify deploy --prod
```

**Ou via interface:**
1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta do projeto
3. Site no ar em segundos!

#### 2. Vercel
```bash
# Instale Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### 3. GitHub Pages
```bash
# 1. Crie um repositório no GitHub
# 2. Push do código
git init
git add .
git commit -m "Deploy landing page"
git branch -M main
git remote add origin seu-repo.git
git push -u origin main

# 3. Ative GitHub Pages nas configurações do repo
#    Settings > Pages > Source: main branch
```

#### 4. Firebase Hosting
```bash
# Instale Firebase CLI
npm install -g firebase-tools

# Login e init
firebase login
firebase init hosting

# Deploy
npm run build:css
firebase deploy
```

### Configurações Específicas por Plataforma

#### Netlify
Crie `netlify.toml` na raiz:
```toml
[build]
  command = "npm run build:css"
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Vercel
Crie `vercel.json` na raiz:
```json
{
  "buildCommand": "npm run build:css",
  "outputDirectory": ".",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Pós-Deploy

Após fazer deploy, teste:
- ✅ Todos os links funcionam
- ✅ Imagens carregam corretamente
- ✅ CSS está sendo aplicado
- ✅ Site é responsivo em mobile
- ✅ Performance no [PageSpeed Insights](https://pagespeed.web.dev/)
- ✅ SEO básico no [Lighthouse](https://developers.google.com/web/tools/lighthouse)

## 🧪 Testes e Qualidade

### Ferramentas Recomendadas

**Performance:**
- Google PageSpeed Insights
- WebPageTest
- GTmetrix

**Responsividade:**
- Chrome DevTools (F12 > Toggle Device Toolbar)
- Responsively App
- BrowserStack

**Validação:**
- W3C HTML Validator
- W3C CSS Validator

**Acessibilidade:**
- WAVE Web Accessibility Evaluation Tool
- axe DevTools
- Lighthouse Accessibility Audit

## 📚 Recursos e Referências

### Documentação
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Google Fonts](https://fonts.google.com/)

### Inspiração
- [Tailwind UI](https://tailwindui.com/)
- [Flowbite](https://flowbite.com/)
- [daisyUI](https://daisyui.com/)

## 🐛 Troubleshooting

### CSS não está sendo aplicado
```bash
# Verifique se o arquivo existe
ls css/output.css

# Recompile o CSS
npm run build:css

# Limpe o cache do navegador (Ctrl + Shift + R)
```

### Comando npm não encontrado
```bash
# Verifique se Node.js está instalado
node --version

# Reinstale as dependências
rm -rf node_modules
npm install
```

### Build falha
```bash
# Verifique se tailwind.config.js está correto
# Verifique se src/input.css existe
# Reinstale TailwindCSS
npm install -D tailwindcss
```

### Logo não aparece
```bash
# Verifique se o arquivo existe
ls imgs/silicon_sistemas.png

# Verifique o caminho no HTML
# Deve ser: ./imgs/silicon_sistemas.png
```

## 📞 Suporte

Para dúvidas ou problemas:
- 📧 Email: contato@siliconsistemas.com
- 💬 WhatsApp: [Clique aqui](https://wa.me/5500000000000)

## 📄 Licença

Este projeto foi desenvolvido para Silicon Sistemas. © 2026 Todos os direitos reservados.

## 🎉 Changelog

### Versão 1.3.1 (Março 2026)
- ✅ **Ícones Sociais Aprimorados** - Design profissional melhorado
  - Botões estilo badge com gradientes
  - LinkedIn: gradiente azul oficial (from-blue-600 to-blue-700)
  - GitHub: gradiente cinza escuro (from-gray-800 to-gray-900)
  - Sombras coloridas no hover (shadow-blue-500/50, shadow-gray-500/50)
  - Efeito scale no hover (hover:scale-105)
  - Ícones com animação de scale no grupo
  - Usernames visíveis (/in/georgewneto, @georgewneto)
  - Padding aumentado (px-6 py-3)
  - Border-radius arredondado (rounded-xl)
  - Transições suaves (duration-300)

### Versão 1.3.0 (Março 2026)
- ✅ **Links Sociais no Footer** - LinkedIn e GitHub adicionados
  - Ícones SVG customizados
  - LinkedIn: hover azul (https://www.linkedin.com/in/georgewneto/)
  - GitHub: hover branco (https://github.com/georgewneto)
  - Transições suaves de cor
  - Abertura em nova aba com segurança

### Versão 1.2.0 (Março 2026)
- ✅ **Slide Python adicionado** - Quarto perfil no slideshow
  - Especialista Python & Flask
  - Foco em automação e APIs RESTful
  - Gradiente verde temático
  - Tags: Python, Flask, SQLAlchemy, React, Automação

### Versão 1.1.0 (Março 2026)
- ✅ **Slideshow de Especialistas** - Nova seção interativa
  - 4 perfis profissionais (.NET, PHP, Java, Python)
  - Rotação automática a cada 6 segundos
  - Navegação manual com setas e indicadores
  - Gradientes coloridos por tecnologia
  - Badges e tags personalizados
  - JavaScript vanilla otimizado
- ✅ **Melhorias na Logo**
  - Logo aumentada em todas as seções
  - Containers brancos com bordas arredondadas
  - Sombras profissionais (shadow-lg, shadow-2xl)
  - Logo adicionada na Hero Section com animação
  - Efeito hover com scale
  - Melhor contraste e visibilidade

### Versão 1.0.0 (Março 2026)
- ✅ TailwindCSS 3.4.1 instalado localmente
- ✅ Sistema de build configurado
- ✅ Logo integrada em header, sobre e footer
- ✅ Design moderno com gradientes e animações
- ✅ 9 seções completas e responsivas
- ✅ Cards interativos com hover effects
- ✅ Background mesh gradient
- ✅ Header fixo com backdrop blur
- ✅ CTAs otimizados para conversão
- ✅ Documentação completa
- ✅ Deploy-ready

---

**Desenvolvido com ❤️ para Silicon Sistemas**

*APIs e Integrações Corporativas - Arquitetura que escala*
