# Sistema de Agendamento de Visitas Técnicas

Sistema completo de front-end para agendamento de visitas técnicas e cadastro de clientes, desenvolvido com HTML5, CSS3 moderno e JavaScript puro.

## 📋 Características

### Requisitos Obrigatórios Implementados

✅ **Estrutura Completa:**
- Landing page com hero section
- Seção sobre o sistema
- Conteúdo principal com 5+ seções (Agendamentos, Clientes, Serviços, Galeria, Multimídia)
- Galeria de trabalhos
- Seção multimídia (vídeo e áudio)
- Formulário de contato

✅ **HTML Semântico e Meta Tags:**
- Uso correto de elementos semânticos (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`)
- Meta tags para SEO e acessibilidade
- Estrutura semântica completa

✅ **CSS Responsivo (Mobile-First):**
- Design mobile-first
- Uso de Flexbox e CSS Grid
- Breakpoints responsivos
- Layout adaptável para todos os dispositivos

✅ **Funcionalidades JavaScript:**
1. **Smooth Scroll** - Navegação suave entre seções
2. **Busca** - Busca em tempo real para agendamentos e clientes
3. **Favoritos com localStorage** - Marcar clientes favoritos, persistidos no localStorage
4. **Validação de Formulário** - Validação em tempo real e no submit
5. **CRUD Completo** - Criar, ler, atualizar e deletar agendamentos e clientes
6. **Persistência de Dados** - Todos os dados salvos no localStorage

✅ **Acessibilidade:**
- Atributos `alt` em todas as imagens
- Navegação por teclado funcional
- Rótulos (`<label>`) em todos os formulários
- Atributos ARIA apropriados
- Foco visível em elementos interativos
- Suporte a leitores de tela

✅ **Código Organizado:**
- Estrutura de pastas clara
- Código comentado e documentado
- Separação de responsabilidades

### Extras Implementados

✨ **Tema Escuro/Claro:**
- Alternância entre temas claro e escuro
- Preferência salva no localStorage
- Transições suaves

✨ **Animações com Intersection Observer:**
- Animações de entrada quando elementos entram na viewport
- Performance otimizada

✨ **Microinterações:**
- Efeitos hover em botões e cards
- Feedback visual em ações do usuário
- Animações sutis e profissionais

✨ **PWA Básico:**
- Manifest.json configurado
- Suporte para instalação como app

## 🚀 Como Usar

### Instalação

1. Clone ou baixe o repositório
2. Abra o arquivo `index.html` em um navegador moderno
3. Não é necessário servidor, funciona localmente

### Funcionalidades Principais

#### Cadastro de Clientes
1. Navegue até a seção "Clientes"
2. Preencha o formulário com os dados do cliente
3. Clique em "Cadastrar Cliente"
4. O cliente será salvo e aparecerá na lista

#### Agendamento de Visitas
1. Navegue até a seção "Agendamentos"
2. Selecione um cliente (clientes favoritos aparecem primeiro com ⭐)
3. Preencha data, hora e tipo de serviço
4. Adicione uma descrição opcional
5. Clique em "Agendar Visita"

#### Busca
- Use a barra de busca nas seções de Agendamentos ou Clientes
- A busca é feita em tempo real conforme você digita

#### Favoritos
- Clique no ícone de estrela (☆) ao lado de um cliente para marcá-lo como favorito
- Clientes favoritos aparecem primeiro nas listas e no seletor de agendamentos

#### Tema Escuro/Claro
- Clique no botão de tema no header para alternar entre modo claro e escuro
- Sua preferência será salva automaticamente

## 📁 Estrutura de Arquivos

```
.
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
├── manifest.json       # Manifest do PWA
└── README.md           # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com:
  - CSS Grid
  - Flexbox
  - CSS Variables (Custom Properties)
  - Media Queries
  - Animações CSS
- **JavaScript (ES6+)** - Funcionalidades interativas:
  - LocalStorage API
  - Intersection Observer API
  - Form Validation API
  - DOM Manipulation

## 📱 Compatibilidade

- ✅ Chrome/Edge (últimas versões)
- ✅ Firefox (últimas versões)
- ✅ Safari (últimas versões)
- ✅ Navegadores mobile modernos

## ♿ Acessibilidade

O sistema foi desenvolvido seguindo as diretrizes WCAG 2.1:
- Navegação por teclado completa
- Contraste adequado de cores
- Rótulos e descrições em todos os elementos interativos
- Atributos ARIA quando necessário
- Foco visível em todos os elementos

## 💾 Armazenamento de Dados

Todos os dados são armazenados localmente no navegador usando `localStorage`:
- `clientes` - Lista de clientes cadastrados
- `agendamentos` - Lista de agendamentos
- `favoritos` - IDs dos clientes favoritos
- `theme` - Preferência de tema (claro/escuro)

**Nota:** Os dados são armazenados apenas no navegador local. Para produção, seria necessário integrar com um backend.

## 🎨 Personalização

### Cores
As cores podem ser personalizadas através das variáveis CSS em `styles.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    --accent-color: #f59e0b;
    /* ... */
}
```

### Conteúdo
- Edite `index.html` para alterar textos e estrutura
- Adicione suas próprias imagens na seção de galeria
- Personalize os tipos de serviço em `script.js`

## 📝 Notas de Desenvolvimento

- O sistema utiliza imagens do Unsplash como placeholders
- Para produção, substitua por imagens próprias
- O vídeo do YouTube é um placeholder - substitua pelo seu próprio conteúdo
- O áudio está configurado mas sem arquivo - adicione seu próprio arquivo de áudio

## 🔒 Segurança

- Validação de formulários no cliente
- Sanitização de HTML para prevenir XSS
- Em produção, adicione validação no servidor

## 📄 Licença

Este projeto foi desenvolvido como atividade de front-end.

## 👨‍💻 Autor

Desenvolvido como projeto de demonstração de habilidades em HTML5, CSS3 e JavaScript.

---

**Versão:** 1.0.0  
**Última atualização:** 2024

