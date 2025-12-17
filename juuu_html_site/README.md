# 🎁 Presente de Aniversário - Juuu (HTML/CSS/JavaScript Puro)

Bem-vindo ao seu site de aniversário especial! Este é um presente digital delicado, emocional e visualmente bonito, criado com carinho, admiração e fé para celebrar você no seu dia especial.

## 📋 Estrutura do Projeto

```
juuu_html_site/
├── index.html          # Arquivo HTML principal
├── style.css           # Estilos CSS
├── script.js           # Funcionalidades JavaScript
├── images/             # Pasta com imagens
│   ├── hero-background.png
│   ├── our-lady-illustration.png
│   └── faith-accent-pattern.png
├── music/              # Pasta para música (você deve adicionar)
│   └── mariana-music.mp3 (ADICIONE AQUI)
├── README.md           # Este arquivo
└── blueprint.md        # Especificações técnicas
```

## 🚀 Como Usar

### 1. Abrir o Site

Simplesmente abra o arquivo `index.html` em seu navegador. Não há dependências externas ou necessidade de servidor.

```bash
# No terminal, navegue até o diretório e abra:
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

Ou arraste o arquivo `index.html` para seu navegador.

### 2. Adicionar Fotos Reais

As fotos da galeria estão atualmente com imagens placeholder. Para adicionar suas fotos reais:

1. **Prepare suas fotos** em formato JPG ou PNG
2. **Coloque-as na pasta `images/`**
3. **Abra o arquivo `index.html`** em um editor de texto
4. **Procure pela seção "Photo Gallery"** e atualize os `src` das imagens:

```html
<!-- Antes (placeholder) -->
<img src="images/hero-background.png" alt="Foto 1" class="gallery-img">

<!-- Depois (sua foto) -->
<img src="images/sua-foto-1.jpg" alt="Foto 1" class="gallery-img">
```

### 3. Adicionar Música Mariana

Para que o player de música funcione:

1. **Obtenha um arquivo MP3** de música mariana (sugestões: "Ave Maria", "Maria, Mãe de Deus", "Salve Rainha")
2. **Renomeie o arquivo** para `mariana-music.mp3`
3. **Crie uma pasta `music/`** na raiz do projeto (se não existir)
4. **Coloque o arquivo** em `music/mariana-music.mp3`
5. **Recarregue o site** no navegador

O player carregará automaticamente a música.

### 4. Editar Textos

Todos os textos podem ser facilmente editados abrindo `index.html` em um editor de texto:

- **Hero Section (Abertura):** Procure por `<h1 class="hero-title">`
- **Frases de Admiração:** Procure por `<div class="phrase-card">`
- **Cartinha Carinhosa:** Procure por `<section id="letter">`
- **Referência Bíblica:** Procure por `<div class="biblical-reference">`
- **Mensagem Final:** Procure por `<section id="closing-message">`

### 5. Alterar Cores

As cores estão definidas em `style.css` na seção `:root`:

```css
:root {
    --color-creamy-white: #FAFAF8;           /* Fundo principal */
    --color-soft-blue: #E8F4F8;              /* Seções alternadas */
    --color-contemplative-blue: #4A90B8;     /* Textos principais */
    --color-soft-gold: #D4AF8C;              /* Acentos */
    --color-dark-gray: #2C3E50;              /* Texto do corpo */
}
```

Altere os valores hexadecimais para as cores desejadas.

### 6. Personalizar Data de Aniversário

Procure por `<p class="closing-date">` em `index.html` e altere a data:

```html
<!-- Antes -->
<p class="closing-date">17 de dezembro</p>

<!-- Depois -->
<p class="closing-date">Sua data aqui</p>
```

## 🎨 Design Visual

### Paleta de Cores
- **Branco cremoso** (#FAFAF8): Fundo principal
- **Azul suave** (#E8F4F8): Seções alternadas
- **Azul contemplativo** (#4A90B8): Textos principais e acentos
- **Ouro suave** (#D4AF8C): Divisores e elementos espirituais
- **Cinza escuro** (#2C3E50): Texto do corpo

### Tipografia
- **Playfair Display** (serif elegante): Títulos e headings
- **Poppins** (sans-serif moderno): Corpo de texto
- **Lora** (serif clássico): Subtítulos

### Animações
- **Fade-in suave** ao scroll (800ms)
- **Bounce** no indicador de scroll
- **Hover effects** suaves em cards e botões
- **Transições fluidas** (300-500ms)

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- 📱 Smartphones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

Todos os componentes se adaptam automaticamente ao tamanho da tela.

## 🎵 Sobre o Player de Música

O player está integrado ao design minimalista:
- **Localizado** na base da página (fixo)
- **Controles:** Play/Pause, Volume, Barra de Progresso
- **Comportamento:** Começa pausado para não interromper a leitura
- **Volume ajustável** de 0-100%
- **Barra de progresso** interativa

**Nota:** O arquivo `mariana-music.mp3` deve estar em `music/` para que o player funcione.

## 🔧 Recursos Técnicos

### Funcionalidades JavaScript
- **Intersection Observer** para animações fade-in ao scroll
- **Music Player** com controles completos
- **Scroll suave** para links internos
- **Detecção de preferência de movimento reduzido** (acessibilidade)
- **Ajuste automático de padding** para o player fixo

### Compatibilidade
- ✅ Chrome/Edge (versões recentes)
- ✅ Firefox (versões recentes)
- ✅ Safari (versões recentes)
- ✅ Mobile browsers

## 📝 Seções do Site

| Seção | Descrição |
|-------|-----------|
| **Hero** | Abertura com frase principal e subtítulo espiritual |
| **Admiração** | 6 cards com frases que refletem admiração genuína |
| **Cartinha** | Texto original com tom de sinceridade e carinho |
| **Fé** | Ilustração de Nossa Senhora com referência bíblica |
| **Galeria** | 5 espaços para fotos (substitua pelos seus) |
| **Encerramento** | Mensagem final com data de aniversário |
| **Player** | Player de música mariana (fixo na base) |

## 🆘 Solução de Problemas

### A música não está tocando
- Verifique se o arquivo `mariana-music.mp3` está em `music/`
- Certifique-se de que o nome do arquivo está correto
- Tente usar um arquivo MP3 diferente
- Abra o console do navegador (F12) para ver mensagens de erro

### As imagens não estão aparecendo
- Verifique se os arquivos estão na pasta `images/`
- Certifique-se de que os caminhos em `src` estão corretos
- Tente usar caminhos relativos: `images/nome-do-arquivo.jpg`

### O site não está responsivo
- Certifique-se de que o arquivo `style.css` está sendo carregado
- Verifique se a meta tag `viewport` está presente em `index.html`
- Teste em diferentes tamanhos de tela (use F12 > Toggle device toolbar)

### As animações não estão funcionando
- Verifique se o arquivo `script.js` está sendo carregado
- Abra o console do navegador (F12) para ver erros
- Se você preferir movimento reduzido, as animações serão desativadas automaticamente

## 💙 Notas Especiais

Este site foi criado com:
- ✨ Atenção aos detalhes
- 💙 Carinho genuíno
- 🙏 Respeito à fé cristã
- 🎨 Design minimalista e elegante
- 📱 Responsividade total
- ⚡ Performance otimizada

Cada elemento foi pensado para transmitir sentimento profundo e sincero, sem ser uma declaração explícita, mas deixando claro o valor e a admiração que você merece.

## 🎁 Feliz Aniversário, Juuu!

Que este presente digital seja um reflexo do carinho, admiração e fé que você merece. Que Maria te cubra com seu manto sempre, e que a vida seja gentil com você, assim como você é com todos ao seu redor.

Com todo o carinho,
**Sempre com você** 💙

---

## 📄 Arquivos Inclusos

- `index.html` - Estrutura HTML do site
- `style.css` - Estilos CSS e responsividade
- `script.js` - Funcionalidades JavaScript
- `README.md` - Este arquivo
- `blueprint.md` - Especificações técnicas detalhadas
- `images/` - Pasta com imagens
- `music/` - Pasta para adicionar música (crie se não existir)

## 🚀 Próximos Passos

1. ✅ Adicionar fotos reais na galeria
2. ✅ Adicionar arquivo de música mariana
3. ✅ Revisar e testar em diferentes dispositivos
4. ✅ Compartilhar o link com a pessoa especial

---

**Desenvolvido com amor e dedicação** 💙
