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

## Comparar as animações

Com o Vite rodando, abra o [comparador local](http://localhost:5173/?comparar). Use **←** e **→** para percorrer as 17 versões ou escolha uma delas pelo nome no seletor. As teclas de **1 a 9** levam diretamente às nove primeiras. A aba do navegador mostra o número e o nome da animação. A seta circular repete as animações na altura atual da página. O ícone de abrir em outra aba mostra a versão sem controles. A rota `/` abre a versão 17 (Definitiva). Para ver o site sem as animações novas, use [`?original`](http://localhost:5173/?original).

| Versão | Link direto | O que observar |
| --- | --- | --- |
| 01 Cinema | [`?motion=cinema`](http://localhost:5173/?motion=cinema) | O enquadramento se abre ao redor do nome. A foto e as letras recuam em velocidades diferentes. |
| 02 Cortes | [`?motion=cortes`](http://localhost:5173/?motion=cortes) | As faixas da foto e as duas metades das letras se encaixam. As miniaturas dos projetos surgem em faixas. |
| 03 Órbita | [`?motion=orbita`](http://localhost:5173/?motion=orbita) | As letras giram em perspectiva. A capa, o retrato e os projetos respondem ao ponteiro. |
| 04 Eco | [`?motion=eco`](http://localhost:5173/?motion=eco) | Contornos dourados acompanham o nome. A onda continua nos tópicos e nas tecnologias. |
| 05 Partículas | [`?motion=particulas`](http://localhost:5173/?motion=particulas) | Pontos desenham o nome e se espalham com a rolagem. Na seção Sobre, alterne a foto para ver a transição. |
| 06 Íris | [`?motion=iris`](http://localhost:5173/?motion=iris) | Um diafragma de nove lâminas revela o nome a partir do centro. A máscara circular volta nos projetos. |
| 07 Gravura | [`?motion=gravura`](http://localhost:5173/?motion=gravura) | A luz do retrato determina a espessura das linhas. O contorno das letras se preenche antes da passagem diagonal pelas fotos. |
| 08 Portal | [`?motion=portal`](http://localhost:5173/?motion=portal) | Molduras convergem para o ponteiro. As letras avançam em perspectiva e as imagens se aproximam ao rolar. |
| 09 Aurora | [`?motion=aurora`](http://localhost:5173/?motion=aurora) | Fios de luz ondulam atrás do nome. A onda passa para as letras e a abertura das imagens. |
| 10 Mosaico | [`?motion=mosaico`](http://localhost:5173/?motion=mosaico) | Um conjunto de quadrados recompõe o retrato e se dispersa ao rolar. As fotos se revelam em células. |
| 11 Dobra | [`?motion=dobra`](http://localhost:5173/?motion=dobra) | Sete painéis articulados abrem o retrato. Os projetos giram para lados alternados. |
| 12 Constelação | [`?motion=constelacao`](http://localhost:5173/?motion=constelacao) | Estrelas se conectam em diferentes profundidades. As letras se afastam à medida que a página desce. |
| 13 Película | [`?motion=pelicula`](http://localhost:5173/?motion=pelicula) | Duas tiras de filme percorrem a capa em sentidos opostos. O mesmo movimento passa pelo nome e pelas telas dos projetos. |
| 14 Maré | [`?motion=mare`](http://localhost:5173/?motion=mare) | Ondas distorcem o reflexo do nome. Uma máscara curva revela as imagens de baixo para cima. |
| 15 Galeria | [`?motion=galeria`](http://localhost:5173/?motion=galeria) | As seis miniaturas dos projetos se abrem ao redor do retrato. Os cartões se alinham ao entrar em foco. |
| 16 Assinatura | [`?motion=assinatura`](http://localhost:5173/?motion=assinatura) | Abertura do Cinema, ondas da Aurora e contornos do Eco. A profundidade da Órbita acompanha o ponteiro. A linha da Experiência segue a rolagem, os projetos se alinham como na Galeria e as fotos se abrem como na Íris. |
| 17 Definitiva | [`/`](http://localhost:5173/) | A página principal. Abertura original da Aurora, sem outro efeito disputando o nome. Depois, uma camada de cada vez: profundidade da Órbita no ponteiro, linha dourada do Cinema na Experiência, projetos em leque da Galeria e fotos abrindo em círculo como na Íris. |

As 17 opções compartilham os mesmos componentes, textos, imagens e currículo. Na seção Experiência, a linha dourada acompanha a rolagem nos dois sentidos. Em Projetos, a imagem cresce a partir da miniatura e volta ao ponto de origem. Para inverter a transição durante a abertura, pressione Esc.

O módulo em `src/motion` faz parte da página principal desde a versão 17. Os arquivos SCSS controlam cada sequência. O arquivo `scene.ts` acompanha o ponteiro e a rolagem nativa, e `particles.ts` lê as letras na fonte e no tamanho da tela. Com movimento reduzido, os efeitos ficam desligados.

### Assinatura

Abra a [versão 16 no comparador](http://localhost:5173/?comparar&motion=assinatura). Para rever a abertura, volte ao topo e clique na seta circular. Em Sobre, alterne entre as fotos. Em Experiência, role nos dois sentidos. Em Projetos, abra uma imagem e use Esc para voltar.

A onda se acomoda após quatro segundos e volta a reagir ao ponteiro ou à rolagem. Os estilos próprios da versão ficam em `src/motion/_assinatura.scss`. A animação respeita a preferência de movimento reduzido do sistema.

### Camadas e rolagem

Na capa, o retrato, a composição gráfica, o subtítulo, o nome, o filete dourado, a descrição e os botões se movem em planos independentes. A composição gráfica cede espaço ao texto depois da abertura. No computador, o movimento do mouse volta a ativá-la. No celular, a rolagem cumpre esse papel.

O módulo `src/motion/graphics` desenha as dez novas composições em Canvas 2D com os recursos do próprio site. O arquivo `sections.ts` acompanha os elementos próximos à tela e calcula a distância de cada um ao centro e às bordas. Em `_scroll.scss`, esses valores controlam a profundidade das imagens, os cartões da trajetória, os grupos de habilidades, as citações e o contato. A posição dos botões de projeto permanece estável durante o movimento das imagens.

### Referências de movimento

A relação entre retrato e nome vem do estudo de [Marcus](https://motionsites.ai/design/personal-showcase) e [Grilled](https://motionsites.ai/design/digital-director) no MotionSites. [Hannya](https://motionsites.ai/design/particle-field) inspirou a formação de figuras com pontos. Para as interações, as referências foram as [máscaras tipográficas de Stefan Vitasović](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/), a [perspectiva de Eduard Bodak](https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/) e os [rastros de Maria Vasilyeva](https://tympanus.net/codrops/2026/10/20/maria-vasilyeva-portfolio/).

Na segunda rodada, o estudo de [Joffrey Spitzer](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) orientou a transição entre miniatura e imagem ampliada. O efeito usa a Web Animations API em `useProjectPreview.ts`. A ideia de ativar um item quando ele cruza o centro da tela vem do portfólio [Au-rel.io](https://tympanus.net/codrops/2026/11/09/au-rel-io/). A adaptação para a trajetória profissional está em `journey.ts`. A composição de [Mina](https://motionsites.ai/design/living-portrait-hero), do MotionSites, inspirou o ajuste de ritmo da capa. O nome e o retrato concentram o movimento, enquanto a descrição e os links surgem com um deslocamento de apenas 10 pixels.

Para as versões 06 a 15, a galeria [Vektor no MotionSites](https://motionsites.ai/design/experiments-gallery) inspirou a disposição das imagens em profundidade. O estudo de [Artem Shcherban](https://tympanus.net/codrops/2026/05/02/designing-against-the-gallery-a-two-year-journey-to-a-layered-portfolio-experience/) orientou a separação entre os planos de leitura e as máscaras de imagem. O portfólio de [Jonas Reymondin](https://tympanus.net/codrops/2026/03/16/jonas-reymondins-portfolio-reclaiming-the-ui-eye-through-systems-code-and-pixel-motion/) inspirou o uso de pixels e a diferença de velocidade entre as imagens e o texto.

## Contato

[LinkedIn](https://www.linkedin.com/in/emanoel-rodrigues) · [emanoelrodrigues.dev](https://emanoelrodrigues.dev)

### Definitiva

A versão 17 é a página principal ([`/`](http://localhost:5173/)) e fica por último no [comparador](http://localhost:5173/?comparar). A Aurora abre sozinha. A profundidade da Órbita só acompanha um ponteiro fino, e no celular a rolagem continua nativa. Na Experiência, os cards se encaixam dos dois lados da linha no desktop. Em Projetos, cada print aparece numa janela sobre um palco com brilho dourado, para não se perder no card escuro.
