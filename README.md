# Portfólio — Vitória Cavallaro · Technology & Solutions

[Português](#português) · [English](#english)

---

## Português

Portfólio profissional de **Vitória Cavallaro**, desenvolvido para apresentar
trajetória, áreas de atuação e projetos em tecnologia, além de receber solicitações
de serviços de forma simples e direta.

O site é bilíngue (**português e inglês**), tem **tema claro e escuro** e foi
pensado para funcionar bem no computador, no tablet e no celular.

### Áreas de atuação

O portfólio é organizado em três trilhas, que o visitante escolhe na seção
**Choose Your Track** (Escolha uma trilha):

- **Cybersecurity** — segurança ofensiva e defensiva, Red Team, Ethical Hacking,
  análise de vulnerabilidades, monitoramento e proteção.
- **Cloud & Infrastructure** — computação em nuvem, arquitetura, infraestrutura,
  automação, deploy e práticas de DevOps.
- **Software Development** — desenvolvimento web e mobile, front-end, back-end,
  full stack e APIs.

Ao entrar em uma trilha, o visitante encontra a explicação da área, como o trabalho
é feito e o catálogo de projetos daquela trilha, com filtros por categoria,
tecnologia, ferramenta, provedor e tipo de desenvolvimento.

### Seções do site

- **Home** — apresentação profissional ao lado de uma janela de código
  (`about-me.js`) com etiquetas flutuantes animadas das tecnologias e um terminal.
- **Choose Your Track** — as três trilhas; cada uma abre sua própria vista interna,
  sem sair do site, com explicação e catálogo filtrável de projetos.
- **About Me** — trajetória, formação (Tecnólogo em Segurança Pública e Engenharia
  de Software em andamento) e o conjunto de tecnologias e ferramentas utilizadas.
- **Projects & Solutions** — vitrine com um projeto em destaque de cada trilha,
  levando aos detalhes dentro da trilha correspondente.
- **Let's Build Something** — formulário de contato em três etapas (tipo de
  necessidade, descrição do projeto e dados de contato), enviado pelo Formspree
  direto ao e-mail profissional. A solicitação é totalmente gratuita, com retorno
  em até 48 horas pelo e-mail ou telefone informado.
- **Legal & Privacy** — Política de Privacidade, Política de Cookies e Termos de
  Uso, acessíveis pelo rodapé e lidos dentro do próprio site.

### Projeto em destaque

**Service Desk Interno de TI — Amazon Connect** (Cloud & Infrastructure):
atendimento interno com triagem automática por chatbot em português (Amazon Lex),
reconhecendo pedidos de senha, problemas de rede e solicitações de equipamento, e
roteando cada caso para a fila da equipe responsável no Amazon Connect.

### Tecnologias utilizadas

- **HTML5** — estrutura e conteúdo das páginas.
- **CSS3** — identidade visual Dark Tech (Navy & Dusty Pink), temas claro/escuro,
  animações suaves, navegação em balõezinhos flutuantes e layout responsivo.
- **JavaScript** — alternância de idioma PT/EN e de tema, navegação entre trilhas,
  filtros de projetos, animações e validação do formulário.
- **Tipografia** — Space Grotesk (títulos), Inter (textos) e JetBrains Mono (código).

Não há framework nem etapa de build: é um site estático, leve e fácil de manter.
Para adicionar um projeto novo, basta incluir um item na lista de projetos no
arquivo JavaScript — os filtros e cartões se ajustam automaticamente.

### Estrutura do projeto

```
portfolio-vitoria-cavallaro-codigo/
├── index.html      <- estrutura e conteúdo da página (HTML)
├── css/
│   └── style.css   <- visual: cores, temas, animações e responsivo (CSS)
├── js/
│   └── script.js   <- idioma, tema, trilhas, filtros e formulário (JavaScript)
├── assets/         <- imagens do site (foto do perfil: foto.jpg)
└── README.md       <- este arquivo
```

### Como executar localmente

**Opção 1 — VS Code + Live Server (recomendado):**

1. Abra esta pasta no VS Code.
2. Instale a extensão "Live Server" se ainda não tiver.
3. Clique com o botão direito em `index.html` > "Open with Live Server".

**Opção 2 — Terminal:**

1. Abra o terminal dentro desta pasta.
2. Rode: `python -m http.server 8000`
3. Abra no navegador: http://localhost:8000

### Contato

- **E-mail:** contatovitoriacavallaro@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/vitoriacdev
- **GitHub:** https://github.com/vitoriacdev

---

## English

Professional portfolio of **Vitória Cavallaro**, built to showcase her background,
areas of expertise and technology projects, and to receive service requests in a
simple, direct way.

The site is bilingual (**Portuguese and English**), supports **light and dark
themes**, and is designed to work well on desktop, tablet and mobile.

### Areas of expertise

The portfolio is organized into three tracks, chosen by the visitor in the
**Choose Your Track** section:

- **Cybersecurity** — offensive and defensive security, Red Team, Ethical Hacking,
  vulnerability analysis, monitoring and protection.
- **Cloud & Infrastructure** — cloud computing, architecture, infrastructure,
  automation, deployment and DevOps practices.
- **Software Development** — web and mobile development, front-end, back-end,
  full stack and APIs.

Opening a track shows an explanation of the area, how the work is done, and that
track's project catalog, with filters by category, technology, tool, provider and
development type.

### Site sections

- **Home** — professional introduction next to a code window (`about-me.js`) with
  animated floating technology tags and a terminal.
- **Choose Your Track** — the three tracks; each opens its own internal view,
  without leaving the site, with an explanation and a filterable project catalog.
- **About Me** — background, education (Associate Degree in Public Security and a
  Software Engineering degree in progress) and the technology stack and tools used.
- **Projects & Solutions** — showcase with one featured project from each track,
  linking to the details inside the corresponding track.
- **Let's Build Something** — three-step contact form (type of need, project
  description and contact details), delivered by Formspree straight to the
  professional email. Requests are completely free, with a reply within 48 hours
  by the email or phone provided.
- **Legal & Privacy** — Privacy Policy, Cookie Policy and Terms of Use, accessible
  from the footer and read inside the site itself.

### Featured project

**Internal IT Service Desk — Amazon Connect** (Cloud & Infrastructure):
internal support with automatic triage by a Portuguese chatbot (Amazon Lex),
recognizing password requests, network issues and equipment requests, and routing
each case to the responsible team's queue in Amazon Connect.

### Technologies used

- **HTML5** — page structure and content.
- **CSS3** — Dark Tech visual identity (Navy & Dusty Pink), light/dark themes,
  smooth animations, floating-pill navigation and responsive layout.
- **JavaScript** — PT/EN language and theme switching, track navigation, project
  filters, animations and form validation.
- **Typography** — Space Grotesk (headings), Inter (body text) and JetBrains Mono (code).

There is no framework and no build step: it is a static, lightweight, easy-to-maintain
site. To add a new project, just add an item to the project list in the JavaScript
file — filters and cards adjust automatically.

### Project structure

```
portfolio-vitoria-cavallaro-codigo/
├── index.html      <- page structure and content (HTML)
├── css/
│   └── style.css   <- visuals: colors, themes, animations and responsive (CSS)
├── js/
│   └── script.js   <- language, theme, tracks, filters and form (JavaScript)
├── assets/         <- site images (profile photo: foto.jpg)
└── README.md       <- this file
```

### Running locally

**Option 1 — VS Code + Live Server (recommended):**

1. Open this folder in VS Code.
2. Install the "Live Server" extension if you don't have it yet.
3. Right-click `index.html` > "Open with Live Server".

**Option 2 — Terminal:**

1. Open a terminal inside this folder.
2. Run: `python -m http.server 8000`
3. Open in your browser: http://localhost:8000

### Contact

- **Email:** contatovitoriacavallaro@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/vitoriacdev
- **GitHub:** https://github.com/vitoriacdev
#   p o r t f o l i o v i t o r i a c a v a l l a r o  
 