# Blueprint para Site de Aniversário - Juuu (HTML/CSS/JS Puro)

## 1. Estrutura HTML (Single-Page)

O site será composto pelas seguintes seções principais, em ordem:

1.  `<section id="hero">`
2.  `<section id="admiration-phrases">`
3.  `<section id="letter">`
4.  `<section id="faith">`
5.  `<section id="photo-gallery">`
6.  `<section id="closing-message">`
7.  `<div id="music-player">` (Fixo no rodapé)

## 2. Conteúdo Textual

### 2.1. Hero Section
- **Frase Principal:** Feliz vida, Juuu 🤍
- **Subtítulo:** Que Maria te cubra com seu manto hoje e sempre.

### 2.2. Frases de Admiração (6 Cards)
1. "Seu jeito torna os dias mais leves."
2. "Você tem uma paz que se sente."
3. "Sua fé fala antes mesmo das palavras."
4. "É impossível não sorrir ao lembrar de você."
5. "Você é luz onde quer que vá."
6. "Seu coração é um espelho de bondade."

### 2.3. Cartinha Carinhosa (Texto Principal)
> Existem pessoas que não precisam fazer muito para marcar a vida da gente — apenas ser quem são. Você é assim.
>
> Há algo em você que transcende as palavras. É a forma como você cuida, como ouve, como enxerga o melhor nas pessoas. Sua fé não é apenas uma crença; é uma presença que acalma, que fortalece, que inspira.
>
> Nos dias em que tudo parece pesado, você é aquela brisa suave que nos lembra que ainda há esperança. Nos momentos de incerteza, sua paz nos guia. Nos instantes de alegria, você multiplica a felicidade.
>
> Que Deus continue guiando seus passos e que Maria te acompanhe em cada caminho, hoje e sempre. Que a vida seja gentil com você, assim como você é com todos ao seu redor.
>
> Você merece toda a beleza, toda a graça e toda a bênção que este mundo pode oferecer.

### 2.4. Seção de Fé
- **Referência Bíblica:** "Alegra-te, cheia de graça, o Senhor está contigo." (Lucas 1:28)
- **Imagem:** `images/our-lady-illustration.png`

### 2.5. Galeria de Fotos
- 5 espaços para fotos. (Usar placeholders ou as imagens originais do projeto, se houverem. Vou usar as imagens originais do projeto como placeholders, pois o usuário deve substituí-las.)
- **Imagens disponíveis (placeholders):**
    - `images/hero-background.png` (usada no Hero, mas pode ser usada como placeholder na galeria se necessário)
    - `images/faith-accent-pattern.png`
    - `images/our-lady-illustration.png`

### 2.6. Mensagem Final
- **Frase de Encerramento:** Que a vida seja gentil com você, assim como você é com todos ao seu redor.
- **Data de Aniversário:** 17 de dezembro

## 3. Especificações de Design (CSS)

### 3.1. Paleta de Cores (Variáveis CSS)
```css
:root {
    --color-creamy-white: #FAFAF8; /* Fundo principal */
    --color-soft-blue: #E8F4F8; /* Seções alternadas */
    --color-contemplative-blue: #4A90B8; /* Textos principais e acentos */
    --color-soft-gold: #D4AF8C; /* Divisores e elementos espirituais */
    --color-dark-gray: #2C3E50; /* Texto do corpo */
}
```

### 3.2. Tipografia (Fontes do Google Fonts)
- **Títulos:** 'Playfair Display', serif
- **Corpo de Texto:** 'Poppins', sans-serif
- **Subtítulos:** 'Lora', serif

### 3.3. Estilo Visual
- Fundo principal: `var(--color-creamy-white)`
- Seções alternadas (ex: Frases de Admiração): `var(--color-soft-blue)`
- Acentos (divisores, destaque bíblico): `var(--color-soft-gold)`
- **Hero Section:** Fundo com gradiente suave em tons de azul (`images/hero-background.png` como base ou um gradiente CSS).

## 4. Funcionalidades JavaScript

### 4.1. Animação de Scroll (Fade-in)
- Todos os cards de admiração e seções devem ter um efeito `fade-in` suave (800ms) ao entrar na viewport.
- Usar `Intersection Observer` para detectar a visibilidade dos elementos.

### 4.2. Player de Música
- **Funcionalidade:** Play/Pause, Volume, Barra de Progresso.
- **Música:** O usuário deve adicionar o arquivo `mariana-music.mp3` em `juuu_html_site/music/`.
- **Comportamento:** Começa pausado por padrão.

## 5. Ativos (Imagens)

- `images/hero-background.png`
- `images/our-lady-illustration.png`
- `images/faith-accent-pattern.png`
- **Galeria:** 5 espaços para fotos (o usuário deve substituir).

## 6. Próximos Passos
1.  Criar `juuu_html_site/index.html`.
2.  Criar `juuu_html_site/style.css`.
3.  Criar `juuu_html_site/script.js`.
4.  Implementar as seções e o design.
5.  Implementar a lógica JavaScript (animações e player de música).
6.  Testar responsividade.
7.  Entregar.
