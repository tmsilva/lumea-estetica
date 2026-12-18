# Lumea Estética Avançada — landing page de portfólio

Landing page conceitual de uma clínica estética premium fictícia, criada como projeto de portfólio por [Thiago de Melo](https://thiago-devportfolio.vercel.app/). Marca, valores e depoimentos são fictícios.

**Demonstração:** https://lumea-estetica-eight.vercel.app/

## Destaques

- Hero premium com efeitos discretos (reveal ao rolar, parallax leve, brilho nos botões)
- 6 tratamentos com filtro por categoria e valores ilustrativos
- Quiz “Qual tratamento combina com você?”, com 4 perguntas, progresso, voltar e recomendação justificada
- Antes/depois ilustrativo, depoimentos em carrossel e FAQ em acordeão
- Formulário validado que gera mensagem pronta para WhatsApp (sem número real conectado)
- Modo claro e escuro, responsivo, com respeito a `prefers-reduced-motion`
- Open Graph, Twitter Card e favicon para compartilhamento

## Tecnologias

HTML, CSS e JavaScript puros, sem build. Fontes carregadas do Google Fonts.

## Estrutura

- `index.html` — estrutura e conteúdo
- `styles.css` — estilos e efeitos
- `script.js` / `script-2.js` — interações (quiz, filtros, formulário etc.)
- `assets/` — imagens da página
- `favicon.svg` — ícone da marca fictícia

## Rodar localmente

Sirva a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

## Publicar na Vercel

1. Na Vercel, clique em **Add New → Project** e importe este repositório.
2. Use **Framework Preset: Other** e nenhum comando de build.
3. Clique em **Deploy**.
