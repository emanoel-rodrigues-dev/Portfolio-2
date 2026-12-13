# Portfólio · Emanoel Rodrigues

Meu portfólio de desenvolvedor full stack, no ar em **[emanoelrodrigues.dev](https://emanoelrodrigues.dev)**.

[![Prévia do portfólio](public/og-image-v2.png)](https://emanoelrodrigues.dev)

## O que tem no site

- **Sobre mim** e **jornada profissional**
- **Cases selecionados:** DARM / Furukawa / Lightera, UpClinic, Jôjô Make, UpLicita, BookTrade e Minha Grana, com print de cada um
- **Habilidades**, **recomendações** do LinkedIn e **disponibilidade**
- Currículo resumido para baixar

## Stack

- React 19 e TypeScript
- Vite 8
- SCSS Modules, com variáveis e mixins compartilhados
- Deploy na Vercel a cada commit no `master`

## Detalhes de implementação

- Animações de entrada com `IntersectionObserver` (`useRevealOnScroll`) e menu que marca a seção visível (`useActiveSection`)
- Respeita `prefers-reduced-motion`: quem desativa animações no sistema vê o conteúdo sem movimento
- Prints dos cases em WebP, com PNG como alternativa, carregados sob demanda (`loading="lazy"`)
- SEO: Open Graph para a prévia no WhatsApp e no LinkedIn, dados estruturados (JSON-LD), `sitemap.xml` e `robots.txt`

## Estrutura

```
src/
  components/   uma pasta por seção (Hero, About, Experience, Projects, Skills...)
  hooks/        useRevealOnScroll e useActiveSection
  styles/       variáveis, mixins e estilos globais
  utils/        apoio às animações
public/
  cases/        prints dos projetos (WebP e PNG)
```

## Rodar localmente

Precisa do Node 20.19 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist
npm run lint
```

## Contato

[LinkedIn](https://www.linkedin.com/in/emanoel-rodrigues) · [emanoelrodrigues.dev](https://emanoelrodrigues.dev)
