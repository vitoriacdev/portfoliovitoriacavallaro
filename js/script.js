"use strict";
/* =====================================================================
   Portfólio — Vitória Cavallaro · Technology & Solutions
   Arquitetura expansível: para adicionar um projeto, basta incluir um
   novo objeto no array PROJECTS abaixo (ele aparece automaticamente no
   catálogo da trilha, nos filtros e, se featured:true, na vitrine).
   ===================================================================== */

/* Configuração do formulário de contato.
   Envio pelo Formspree: a solicitação chega direto no e-mail
   profissional, sem abrir o aplicativo de e-mail do visitante.
   (mode:"mailto" seria a alternativa antiga, abrindo o e-mail
   do visitante com a mensagem pronta.) */
var FORM_CONFIG = {
  mode: "endpoint",
  email: "contatovitoriacavallaro@gmail.com",
  endpoint: "https://formspree.io/f/mrpkywry"
};

var state = {
  lang: "pt",
  theme: "dark",
  track: "cloud",
  trackViewId: null,
  filters: {},
  legalDoc: null,
  legalReturn: "home",
  savedScroll: 0,
  formStep: 1,
  formStartedAt: Date.now()
};

var ICONS = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4.5"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19a4.5 4.5 0 0 0 .42-8.98 6 6 0 0 0-11.7 1.62A4 4 0 0 0 7 19h10.5z"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M13.5 4l-3 16"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 17 6-5-6-5M12 19h8"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15c-1.5 1.2-2 5-2 5s3.8-.5 5-2M14 4c3-2 7-2 7-2s0 4-2 7l-8 8-5-5 8-8z"/><circle cx="15" cy="9" r="2"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:17px;height:17px"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'
};

/* ---------------- Trilhas ---------------- */
var TRACKS = {
  cyber: {
    icon: "shield",
    title: { pt: "Cibersegurança", en: "Cybersecurity" },
    tagline: {
      pt: "Segurança ofensiva e defensiva: encontrar vulnerabilidades antes dos atacantes e proteger sistemas com monitoramento e boas práticas.",
      en: "Offensive and defensive security: finding vulnerabilities before attackers do and protecting systems with monitoring and best practices."
    },
    catalogDesc: {
      pt: "Projetos de Segurança Ofensiva (Red Team, Hacking Ético, análise de vulnerabilidades) e Segurança Defensiva (monitoramento, hardening e proteção).",
      en: "Offensive Security projects (Red Team, Ethical Hacking, vulnerability analysis) and Defensive Security (monitoring, hardening and protection)."
    },
    subs: [
      { pt: "Segurança Ofensiva", en: "Offensive Security" },
      { pt: "Red Team", en: "Red Team" },
      { pt: "Hacking Ético", en: "Ethical Hacking" },
      { pt: "Segurança Defensiva", en: "Defensive Security" },
      { pt: "Monitoramento", en: "Monitoring" }
    ],
    filters: [
      { key: "categories", label: { pt: "Categoria", en: "Category" }, options: [
        { v: "offensive", pt: "Ofensiva", en: "Offensive" },
        { v: "defensive", pt: "Defensiva", en: "Defensive" },
        { v: "vuln-analysis", pt: "Análise de vulnerabilidades", en: "Vulnerability analysis" },
        { v: "monitoring", pt: "Monitoramento", en: "Monitoring" }
      ]},
      { key: "technologies", label: { pt: "Tecnologia", en: "Technology" }, options: [
        { v: "network-security", pt: "Segurança de redes", en: "Network security" },
        { v: "web-security", pt: "Segurança web", en: "Web security" },
        { v: "linux", pt: "Linux", en: "Linux" },
        { v: "siem", pt: "SIEM / Logs", en: "SIEM / Logs" }
      ]},
      { key: "tools", label: { pt: "Ferramenta", en: "Tool" }, options: [
        { v: "nmap", pt: "Nmap", en: "Nmap" },
        { v: "wireshark", pt: "Wireshark", en: "Wireshark" },
        { v: "burp-suite", pt: "Burp Suite", en: "Burp Suite" },
        { v: "kali-linux", pt: "Kali Linux", en: "Kali Linux" }
      ]}
    ],
    emptyTitle: { pt: "Catálogo em construção", en: "Catalog under construction" },
    emptyText: {
      pt: "Os primeiros projetos de Cibersegurança estão em preparação — estudos e laboratórios de segurança ofensiva e defensiva serão publicados aqui, com problema, método e resultados documentados.",
      en: "The first Cybersecurity projects are in preparation — offensive and defensive security studies and labs will be published here, with documented problem, method and results."
    }
  },
  cloud: {
    icon: "cloud",
    title: { pt: "Cloud e Infraestrutura", en: "Cloud & Infrastructure" },
    tagline: {
      pt: "Arquitetura em nuvem, infraestrutura, automação e deploy — com práticas de DevOps para entregar com segurança e escala.",
      en: "Cloud architecture, infrastructure, automation and deployment — with DevOps practices to deliver securely and at scale."
    },
    catalogDesc: {
      pt: "Projetos de cloud computing e infraestrutura: arquitetura, automação, deploy e DevOps, filtráveis por provedor, serviço, ferramenta e tecnologia.",
      en: "Cloud computing and infrastructure projects: architecture, automation, deployment and DevOps, filterable by provider, service, tool and technology."
    },
    subs: [
      { pt: "Computação em Nuvem", en: "Cloud Computing" },
      { pt: "Infraestrutura", en: "Infrastructure" },
      { pt: "Automação", en: "Automation" },
      { pt: "Deploy", en: "Deployment" },
      { pt: "DevOps", en: "DevOps" }
    ],
    filters: [
      { key: "categories", label: { pt: "Categoria", en: "Category" }, options: [
        { v: "cloud-architecture", pt: "Arquitetura em nuvem", en: "Cloud architecture" },
        { v: "automation", pt: "Automação", en: "Automation" },
        { v: "contact-center", pt: "Contact Center", en: "Contact Center" },
        { v: "devops", pt: "DevOps", en: "DevOps" }
      ]},
      { key: "providers", label: { pt: "Provedor", en: "Provider" }, options: [
        { v: "aws", pt: "AWS", en: "AWS" },
        { v: "azure", pt: "Microsoft Azure", en: "Microsoft Azure" },
        { v: "gcp", pt: "Google Cloud", en: "Google Cloud" }
      ]},
      { key: "services", label: { pt: "Serviço", en: "Service" }, options: [
        { v: "amazon-connect", pt: "Amazon Connect", en: "Amazon Connect" },
        { v: "amazon-lex", pt: "Amazon Lex", en: "Amazon Lex" },
        { v: "ec2", pt: "Amazon EC2", en: "Amazon EC2" },
        { v: "s3", pt: "Amazon S3", en: "Amazon S3" }
      ]},
      { key: "tools", label: { pt: "Ferramenta", en: "Tool" }, options: [
        { v: "aws-console", pt: "AWS Management Console", en: "AWS Management Console" },
        { v: "chat-widget", pt: "Widget de chat", en: "Chat widget" },
        { v: "docker", pt: "Docker", en: "Docker" },
        { v: "git", pt: "Git", en: "Git" }
      ]},
      { key: "technologies", label: { pt: "Tecnologia", en: "Technology" }, options: [
        { v: "conversational-ai", pt: "IA conversacional", en: "Conversational AI" },
        { v: "nlp", pt: "NLP (pt-BR)", en: "NLP (pt-BR)" },
        { v: "chat-routing", pt: "Roteamento de chat", en: "Chat routing" },
        { v: "iac", pt: "Infraestrutura como código", en: "Infrastructure as code" }
      ]}
    ],
    emptyTitle: { pt: "Nenhum projeto com esses filtros", en: "No projects match these filters" },
    emptyText: {
      pt: "Tente remover algum filtro para ver os projetos desta trilha.",
      en: "Try removing a filter to see this track's projects."
    }
  },
  software: {
    icon: "code",
    title: { pt: "Desenvolvimento de Software", en: "Software Development" },
    tagline: {
      pt: "Sistemas, aplicações e ferramentas — web, mobile, front-end, back-end, full stack e APIs bem projetadas.",
      en: "Systems, applications and tools — web, mobile, front-end, back-end, full stack and well-designed APIs."
    },
    catalogDesc: {
      pt: "Catálogo de desenvolvimento de software, filtrável por tipo de desenvolvimento, linguagem, framework e ferramenta.",
      en: "Software development catalog, filterable by development type, language, framework and tool."
    },
    subs: [
      { pt: "Desenvolvimento Web", en: "Web Development" },
      { pt: "Desenvolvimento Mobile", en: "Mobile Development" },
      { pt: "Front-end", en: "Front-end" },
      { pt: "Back-end", en: "Back-end" },
      { pt: "Full Stack", en: "Full Stack" },
      { pt: "APIs", en: "APIs" }
    ],
    filters: [
      { key: "categories", label: { pt: "Tipo de desenvolvimento", en: "Development type" }, options: [
        { v: "web", pt: "Desenvolvimento Web", en: "Web Development" },
        { v: "mobile", pt: "Desenvolvimento Mobile", en: "Mobile Development" },
        { v: "front-end", pt: "Front-end", en: "Front-end" },
        { v: "back-end", pt: "Back-end", en: "Back-end" },
        { v: "full-stack", pt: "Full Stack", en: "Full Stack" },
        { v: "api", pt: "APIs", en: "APIs" }
      ]},
      { key: "technologies", label: { pt: "Linguagem", en: "Language" }, options: [
        { v: "java", pt: "Java", en: "Java" },
        { v: "python", pt: "Python", en: "Python" },
        { v: "javascript", pt: "JavaScript", en: "JavaScript" },
        { v: "sql", pt: "SQL", en: "SQL" }
      ]},
      { key: "frameworks", label: { pt: "Framework", en: "Framework" }, options: [
        { v: "spring-boot", pt: "Spring Boot", en: "Spring Boot" },
        { v: "rest-api", pt: "APIs REST", en: "REST APIs" }
      ]},
      { key: "tools", label: { pt: "Ferramenta", en: "Tool" }, options: [
        { v: "git", pt: "Git", en: "Git" },
        { v: "docker", pt: "Docker", en: "Docker" },
        { v: "linux", pt: "Linux", en: "Linux" }
      ]}
    ],
    emptyTitle: { pt: "Catálogo em construção", en: "Catalog under construction" },
    emptyText: {
      pt: "Os primeiros projetos de Desenvolvimento de Software estão a caminho — aplicações web, APIs e ferramentas serão publicadas aqui com arquitetura, código e resultados.",
      en: "The first Software Development projects are on the way — web applications, APIs and tools will be published here with architecture, code and results."
    }
  }
};
/* Explicação de cada trilha, exibida na vista interna ao clicar no cartão. */
var TRACK_DETAILS = {
  cyber: {
    aboutTitle: { pt: "Sobre esta área", en: "About this area" },
    about: [
      { pt: "Cibersegurança é a área que protege sistemas, redes e pessoas contra ataques e vazamentos. Trabalho os dois lados: o ofensivo — pensar como um atacante para encontrar vulnerabilidades antes que elas sejam exploradas (Red Team e Hacking Ético) — e o defensivo, com monitoramento, hardening e boas práticas que mantêm o ambiente protegido no dia a dia.",
        en: "Cybersecurity protects systems, networks and people against attacks and leaks. I work both sides: the offensive side — thinking like an attacker to find vulnerabilities before they are exploited (Red Team and Ethical Hacking) — and the defensive side, with monitoring, hardening and best practices that keep the environment protected day to day." },
      { pt: "Minha base em Segurança Pública ajuda aqui: análise de risco, leitura de cenário e disciplina de processo são exatamente o que separa um teste de segurança bem feito de uma tentativa aleatória.",
        en: "My Public Security background helps here: risk analysis, scenario awareness and process discipline are exactly what separates a well-run security test from a random attempt." }
    ],
    approach: [
      { pt: "<strong>Escopo e ética primeiro:</strong> todo teste acontece com autorização, escopo definido e regras claras.", en: "<strong>Scope and ethics first:</strong> every test runs with authorization, a defined scope and clear rules." },
      { pt: "<strong>Reconhecimento e análise:</strong> mapeio a superfície de ataque e priorizo o que realmente importa.", en: "<strong>Recon and analysis:</strong> I map the attack surface and prioritize what truly matters." },
      { pt: "<strong>Relatório acionável:</strong> cada achado vem com impacto, evidência e caminho de correção.", en: "<strong>Actionable reporting:</strong> every finding comes with impact, evidence and a remediation path." },
      { pt: "<strong>Defesa contínua:</strong> monitoramento e hardening para o problema não voltar.", en: "<strong>Continuous defense:</strong> monitoring and hardening so the problem does not come back." }
    ]
  },
  cloud: {
    aboutTitle: { pt: "Sobre esta área", en: "About this area" },
    about: [
      { pt: "Cloud e Infraestrutura é onde os sistemas vivem: arquitetura em nuvem, infraestrutura, automação e deploy. Projeto ambientes que escalam quando o uso cresce, se recuperam de falhas e podem ser observados — em vez de servidores isolados que ninguém sabe como funcionam.",
        en: "Cloud & Infrastructure is where systems live: cloud architecture, infrastructure, automation and deployment. I design environments that scale as usage grows, recover from failures and can be observed — instead of isolated servers nobody understands." },
      { pt: "É a trilha do meu TCC na Escola da Nuvem: um Service Desk interno de TI no Amazon Connect, com bot em português e roteamento automático de chamados, construído e testado na AWS.",
        en: "This is the track of my Escola da Nuvem capstone: an internal IT Service Desk on Amazon Connect, with a Portuguese bot and automatic ticket routing, built and tested on AWS." }
    ],
    approach: [
      { pt: "<strong>Arquitetura antes da ferramenta:</strong> desenho o fluxo e os requisitos, depois escolho os serviços.", en: "<strong>Architecture before tools:</strong> I design the flow and requirements, then choose the services." },
      { pt: "<strong>Automação e DevOps:</strong> deploy repetível e infraestrutura organizada, sem passo manual esquecido.", en: "<strong>Automation and DevOps:</strong> repeatable deployments and organized infrastructure, no forgotten manual steps." },
      { pt: "<strong>Segurança e custo juntos:</strong> acesso mínimo necessário e olho no consumo desde o início.", en: "<strong>Security and cost together:</strong> least-privilege access and an eye on usage from day one." },
      { pt: "<strong>Teste de ponta a ponta:</strong> valido o caminho real do usuário, não só a configuração.", en: "<strong>End-to-end testing:</strong> I validate the real user path, not just the configuration." }
    ]
  },
  software: {
    aboutTitle: { pt: "Sobre esta área", en: "About this area" },
    about: [
      { pt: "Desenvolvimento de Software é construir o produto em si: sistemas, aplicações web e mobile, interfaces, back-end e APIs. Começo pelo problema — quem usa, o que precisa resolver — e só então escolho linguagem, framework e arquitetura. É aqui que a Engenharia de Software vira prática.",
        en: "Software Development is building the product itself: systems, web and mobile applications, interfaces, back-end and APIs. I start from the problem — who uses it, what it must solve — and only then choose language, framework and architecture. This is where Software Engineering becomes practice." },
      { pt: "No catálogo abaixo você filtra por tipo de desenvolvimento, linguagem, framework e ferramenta para encontrar exatamente o tipo de projeto que procura.",
        en: "In the catalog below you can filter by development type, language, framework and tool to find exactly the kind of project you are looking for." }
    ],
    approach: [
      { pt: "<strong>Problema antes do código:</strong> entendo o contexto e o objetivo antes de propor a solução.", en: "<strong>Problem before code:</strong> I understand the context and goal before proposing the solution." },
      { pt: "<strong>Código limpo e testável:</strong> soluções legíveis, organizadas e fáceis de evoluir.", en: "<strong>Clean, testable code:</strong> readable, organized solutions that are easy to evolve." },
      { pt: "<strong>APIs bem projetadas:</strong> contratos claros entre front-end, back-end e integrações.", en: "<strong>Well-designed APIs:</strong> clear contracts between front-end, back-end and integrations." },
      { pt: "<strong>Segurança desde o design:</strong> validação, autenticação e proteção de dados desde a primeira versão.", en: "<strong>Security by design:</strong> validation, authentication and data protection from the first version." }
    ]
  }
};
var TRACK_ORDER = ["cyber", "cloud", "software"];

/* ---------------- Projetos (fonte única de dados) ----------------
   Para adicionar um projeto: copie um objeto, ajuste os campos e
   garanta que categories/technologies/tools/providers/services/
   frameworks usem os valores definidos nos filtros da trilha. */
var PROJECTS = [
  {
    id: "service-desk-amazon-connect",
    track: "cloud",
    featured: true,
    status: "in-progress",
    categories: ["cloud-architecture", "automation", "contact-center"],
    providers: ["aws"],
    services: ["amazon-connect", "amazon-lex"],
    tools: ["aws-console", "chat-widget"],
    technologies: ["conversational-ai", "nlp", "chat-routing"],
    frameworks: [],
    techLabels: ["Amazon Connect", "Amazon Lex", "AWS", "Chat Widget", "pt-BR"],
    title: {
      pt: "Service Desk Interno de TI — Amazon Connect",
      en: "Internal IT Service Desk — Amazon Connect"
    },
    context: { pt: "TCC · Escola da Nuvem", en: "Capstone · Escola da Nuvem" },
    summary: {
      pt: "Help desk interno com triagem automática: o colaborador conversa com um bot em português e o chamado é roteado para a fila certa — Segurança, Rede, Hardware ou Geral.",
      en: "Internal help desk with automatic triage: employees chat with a bot in Portuguese and the ticket is routed to the right queue — Security, Network, Hardware or General."
    },
    problem: {
      pt: "Um service desk interno de TI sem triagem automática: chamados chegam sem classificação, a distribuição entre áreas depende de leitura manual e o colaborador não sabe para onde seu problema foi — o que atrasa o atendimento e sobrecarrega a equipe.",
      en: "An internal IT service desk with no automatic triage: tickets arrive unclassified, distribution across areas depends on manual reading, and employees do not know where their issue went — delaying support and overloading the team."
    },
    objective: {
      pt: "Automatizar a triagem inicial do atendimento interno com um chat inteligente em pt-BR, capaz de reconhecer a intenção do colaborador e encaminhar cada chamado à fila especializada correta, em horário comercial (seg–sex, 08h–18h).",
      en: "Automate the initial triage of internal support with a smart pt-BR chat that recognizes employee intent and routes each ticket to the correct specialized queue, during business hours (Mon–Fri, 8am–6pm)."
    },
    solution: {
      pt: "Um widget de chat na página do colaborador conectado ao Amazon Connect. O bot Amazon Lex (ServiceDeskBot), configurado em português brasileiro, reconhece as intenções PasswordReset, NetworkIssue e HardwareRequest; o fluxo de contato (ServiceDesk-Principal) interpreta a intenção e transfere a conversa para a fila correspondente — Segurança, Rede, Hardware ou Geral (fallback) — onde um atendente assume o chat.",
      en: "A chat widget on the employee page connected to Amazon Connect. The Amazon Lex bot (ServiceDeskBot), configured in Brazilian Portuguese, recognizes the PasswordReset, NetworkIssue and HardwareRequest intents; the contact flow (ServiceDesk-Principal) reads the intent and transfers the conversation to the matching queue — Security, Network, Hardware or General (fallback) — where an agent takes over the chat."
    },
    architecture: {
      pt: "Colaborador → widget de chat → Amazon Connect (fluxo ServiceDesk-Principal) → Amazon Lex (intenções em pt-BR) → filas por área (Segurança · Rede · Hardware · Geral) → atendente. Instância Amazon Connect em us-west-2, horário de funcionamento seg–sex 08h–18h e perfis de roteamento por área.",
      en: "Employee → chat widget → Amazon Connect (ServiceDesk-Principal flow) → Amazon Lex (pt-BR intents) → area queues (Security · Network · Hardware · General) → agent. Amazon Connect instance in us-west-2, business hours Mon–Fri 8am–6pm and routing profiles per area."
    },
    archFlow: ["Chat Widget", "Amazon Lex · pt-BR", "Amazon Connect", "Filas por área", "Atendente"],
    archFlowEn: ["Chat Widget", "Amazon Lex · pt-BR", "Amazon Connect", "Area queues", "Agent"],
    techJustification: [
      { pt: "<strong>Amazon Connect</strong> — contact center em nuvem gerenciado: filas, fluxos e atendimento por chat sem manter servidores de telefonia/chat próprios.", en: "<strong>Amazon Connect</strong> — managed cloud contact center: queues, flows and chat support without running our own telephony/chat servers." },
      { pt: "<strong>Amazon Lex</strong> — reconhecimento de intenção em linguagem natural com suporte a pt-BR, ideal para classificar o chamado a partir da frase do colaborador.", en: "<strong>Amazon Lex</strong> — natural-language intent recognition with pt-BR support, ideal for classifying the ticket from the employee's own words." },
      { pt: "<strong>Widget de chat</strong> — ponto de entrada simples na página do colaborador, sem instalar nada e acessível de qualquer estação.", en: "<strong>Chat widget</strong> — a simple entry point on the employee page, nothing to install, reachable from any workstation." }
    ],
    implementation: {
      pt: "Instância do Amazon Connect criada e configurada com horário comercial, quatro filas por área e perfis de roteamento. Bot Lex treinado com frases de exemplo em português para senha, rede e hardware; fluxo de contato publicado com blocos de saudação, captura de intenção e transferência por fila. Widget de chat incorporado à página de referência do colaborador. Um ponto de atenção real do projeto: a correção do idioma do fluxo para pt-BR, sem a qual o bot não interpretava as frases corretamente.",
      en: "Amazon Connect instance created and configured with business hours, four area queues and routing profiles. Lex bot trained with Portuguese sample utterances for password, network and hardware; contact flow published with greeting, intent capture and per-queue transfer blocks. Chat widget embedded in the employee reference page. A real lesson from the project: fixing the flow language to pt-BR, without which the bot misread the utterances."
    },
    tests: {
      pt: "Testes de ponta a ponta pelo chat: pedido de redefinição de senha encaminhado à fila de Segurança; relato de problema de internet/rede encaminhado à fila de Rede; solicitação de hardware (notebook) encaminhada à fila de Hardware. Também foi testado o lado do atendente, aceitando e respondendo um chat de senha pela interface do agente.",
      en: "End-to-end chat tests: a password-reset request routed to the Security queue; a network/internet issue routed to the Network queue; a hardware request (notebook) routed to the Hardware queue. The agent side was also tested by accepting and answering a password chat in the agent interface."
    },
    results: {
      pt: "Triagem automática funcionando nos três cenários principais, com o chamado chegando à área certa sem leitura manual prévia. Pendências honestas para as próximas etapas: Connect Cases (registro estruturado do chamado), Contact Lens (análise de sentimento e qualidade) e métricas de atendimento (TMA/AHT e FCR).",
      en: "Automatic triage working across the three main scenarios, with tickets reaching the right area with no manual pre-reading. Honest next steps: Connect Cases (structured ticket records), Contact Lens (sentiment and quality analysis) and support metrics (AHT and FCR)."
    },
    github: null
  },
  {
    id: "dindin",
    track: "software",
    featured: true,
    status: "in-progress",
    categories: ["web", "front-end"],
    providers: [],
    services: [],
    tools: ["git"],
    technologies: ["javascript"],
    frameworks: [],
    techLabels: ["HTML", "CSS", "JavaScript", "localStorage"],
    title: {
      pt: "DinDin — Controle Financeiro Pessoal",
      en: "DinDin — Personal Finance Tracker"
    },
    context: { pt: "Projeto pessoal", en: "Personal project" },
    summary: {
      pt: "Aplicação web para organizar entradas, gastos e contas a pagar do dia a dia, com painel do mês, categorias coloridas e relatórios — sem planilha confusa e sem perder vencimento.",
      en: "Web app to organize everyday income, expenses and bills to pay, with a monthly dashboard, color-coded categories and reports — no messy spreadsheet and no missed due dates."
    },
    problem: {
      pt: "Controlar o dinheiro do mês em planilha ou de cabeça é confuso: gastos se perdem, contas vencem sem aviso e fica difícil enxergar para onde o dinheiro foi.",
      en: "Tracking monthly money in a spreadsheet or from memory is messy: expenses get lost, bills come due unnoticed and it is hard to see where the money went."
    },
    objective: {
      pt: "Criar uma aplicação pessoal, simples e visual, para lançar entradas e gastos, acompanhar contas a pagar e enxergar o saldo do mês — pensada para evoluir e, depois, ser usada por outras pessoas.",
      en: "Build a simple, visual personal app to record income and expenses, track bills to pay and see the monthly balance — designed to evolve and later be used by other people."
    },
    solution: {
      pt: "Aplicação web em HTML, CSS e JavaScript puro, em tema preto com verde-lima e índice lateral que abre e fecha (Pesquisar, Página inicial, Transações, Contas a pagar, Relatórios e Importações). Na primeira abertura, um questionário pergunta o nome e se a pessoa tem renda fixa; o salário entra no saldo do mês e o topo saúda pelo nome. Cada categoria tem sua cor, aparecendo nos lançamentos e no gráfico de relatórios. Contas pagas viram gasto automaticamente, com busca, filtros, exportação em CSV e backup em arquivo.",
      en: "Web app in pure HTML, CSS and JavaScript, with a black-and-lime theme and a collapsible side index (Search, Home, Transactions, Bills to pay, Reports and Imports). On first open, a short questionnaire asks your name and whether you have a fixed income; the salary counts toward the monthly balance and the header greets you by name. Each category has its own color, shown on entries and in the reports chart. Paid bills automatically become expenses, with search, filters, CSV export and file backup."
    },
    architecture: {
      pt: "Navegador → interface (HTML/CSS) → lógica em JavaScript (lançamentos, saldo, relatórios) → localStorage (dados salvos no navegador). Sem servidor e sem banco de dados nesta fase.",
      en: "Browser → interface (HTML/CSS) → JavaScript logic (entries, balance, reports) → localStorage (data saved in the browser). No server and no database in this phase."
    },
    archFlow: ["Interface", "JavaScript", "localStorage", "Relatórios"],
    archFlowEn: ["Interface", "JavaScript", "localStorage", "Reports"],
    techJustification: [
      { pt: "<strong>HTML, CSS e JavaScript puro</strong> — base sólida da web, sem framework: ideal para dominar fundamentos e manter o código legível para estudar e evoluir.", en: "<strong>Pure HTML, CSS and JavaScript</strong> — a solid web foundation with no framework: ideal for mastering the fundamentals and keeping the code readable to study and evolve." },
      { pt: "<strong>localStorage</strong> — persistência simples no navegador para a versão básica, sem custo de servidor; a migração para banco de dados entra na próxima fase.", en: "<strong>localStorage</strong> — simple in-browser persistence for the basic version, with no server cost; database migration comes in the next phase." }
    ],
    implementation: {
      pt: "Versão básica de uso pessoal, com dados salvos no navegador, sem login e sem banco de dados ainda. Interface responsiva com menu lateral recolhível, categorias coloridas, contas a pagar direto na tela e questionário de boas-vindas com renda fixa opcional.",
      en: "Basic personal-use version, with data saved in the browser, no login and no database yet. Responsive interface with a collapsible side menu, color-coded categories, bills to pay right on screen and a welcome questionnaire with optional fixed income."
    },
    tests: {
      pt: "Fluxos conferidos no navegador: lançar entrada e gasto, marcar conta como paga e ver o saldo atualizar, buscar e filtrar lançamentos, navegar entre meses e exportar CSV/backup.",
      en: "Flows checked in the browser: adding income and expenses, marking a bill as paid and seeing the balance update, searching and filtering entries, navigating between months and exporting CSV/backup."
    },
    results: {
      pt: "Controle financeiro funcionando para uso pessoal, com saldo do mês e gastos por categoria visíveis de relance. Próximos passos honestos: back-end em Java com Spring Boot, banco de dados e login com senha criptografada, para outras pessoas usarem com os dados de cada uma separados.",
      en: "Finance tracking working for personal use, with monthly balance and spending by category visible at a glance. Honest next steps: a Java with Spring Boot back-end, a database and login with encrypted passwords, so other people can use it with their own data kept separate."
    },
    github: "https://github.com/vitoriacdev/dindin"
  }
];

var STATUS = {
  "in-progress": { pt: "Em desenvolvimento", en: "In development", cls: "" },
  "done": { pt: "Concluído", en: "Completed", cls: "done" },
  "production": { pt: "Em produção", en: "In production", cls: "prod" },
  "archived": { pt: "Arquivado", en: "Archived", cls: "arch" }
};

/* ---------------- Technical Stack & Tools ---------------- */
var STACK = [
  { icon: "code", title: { pt: "Linguagens", en: "Languages" },
    items: ["Java", "Python", "JavaScript", "SQL", "HTML", "CSS"] },
  { icon: "layers", title: { pt: "Frameworks", en: "Frameworks" },
    items: ["Spring Boot", "APIs REST", "HTML/CSS/JS"] },
  { icon: "cloud", title: { pt: "Provedores de Nuvem", en: "Cloud Providers" },
    items: ["AWS", "Amazon Connect", "Amazon Lex", "Computação em Nuvem"] },
  { icon: "terminal", title: { pt: "Infraestrutura e DevOps", en: "Infrastructure & DevOps" },
    items: ["Linux", "Git", "Docker", "Automação", "Deploy", "DevOps"] },
  { icon: "shield", title: { pt: "Ferramentas de Segurança", en: "Security Tools" },
    items: ["Segurança Ofensiva", "Segurança Defensiva", "Análise de vulnerabilidades", "Monitoramento"] },
  { icon: "database", title: { pt: "Bancos de Dados", en: "Databases" },
    items: ["SQL", "Modelagem relacional", "Consultas e relatórios"] }
];
var STACK_ITEMS_EN = {
  "Automação": "Automation", "Computação em Nuvem": "Cloud Computing",
  "Segurança Ofensiva": "Offensive Security", "Segurança Defensiva": "Defensive Security", "Análise de vulnerabilidades": "Vulnerability analysis",
  "Monitoramento": "Monitoring", "Modelagem relacional": "Relational modeling",
  "Consultas e relatórios": "Queries & reporting"
};

/* ---------------- Floating tags (Home) ---------------- */
/* Etiquetas nos dois idiomas, na mesma ordem: ao trocar PT/EN,
   cada etiqueta visível vira a correspondente do outro idioma. */
var FLOAT_POOL = {
  pt: ["Java", "Python", "JavaScript", "SQL", "Spring Boot", "AWS", "Linux", "Git",
    "Docker", "Cibersegurança", "Computação em Nuvem", "Automação", "Infraestrutura",
    "Resolução de Problemas", "Amazon Connect", "Amazon Lex", "DevOps", "APIs REST", "Hacking Ético"],
  en: ["Java", "Python", "JavaScript", "SQL", "Spring Boot", "AWS", "Linux", "Git",
    "Docker", "Cybersecurity", "Cloud Computing", "Automation", "Infrastructure",
    "Problem Solving", "Amazon Connect", "Amazon Lex", "DevOps", "APIs REST", "Ethical Hacking"]
};
function refreshFloatTags() {
  var from = FLOAT_POOL[state.lang === "pt" ? "en" : "pt"];
  var to = FLOAT_POOL[state.lang];
  document.querySelectorAll(".float-tag .tag-label").forEach(function (el) {
    var i = from.indexOf(el.textContent);
    if (i !== -1) el.textContent = to[i];
  });
}

/* ---------------- Documentos legais ----------------
   Refletem o funcionamento real deste site: formulário enviado
   pelo Formspree direto ao e-mail profissional (sem armazenamento
   neste site), sem analytics, sem cookies de rastreamento e sem
   salvar preferências no navegador. */
var LEGAL_UPDATED = { pt: "Última atualização: 22 de dezembro de 2026", en: "Last updated: December 22, 2026" };
var LEGAL = {
  privacy: {
    title: { pt: "Política de Privacidade", en: "Privacy Policy" },
    sections: [
      { h: { pt: "1. Quem é responsável", en: "1. Who is responsible" },
        p: { pt: "Este portfólio é mantido por <strong>Vitória Cavallaro</strong>. Para qualquer assunto relacionado à privacidade e aos seus dados pessoais, o canal de contato é o e-mail <strong>contatovitoriacavallaro@gmail.com</strong>.",
             en: "This portfolio is maintained by <strong>Vitória Cavallaro</strong>. For anything related to privacy and your personal data, the contact channel is <strong>contatovitoriacavallaro@gmail.com</strong>." } },
      { h: { pt: "2. Quais dados são coletados", en: "2. What data is collected" },
        p: { pt: "Os únicos dados pessoais envolvidos são os que <strong>você mesmo informa</strong> no formulário “Let’s Build Something”: tipo de necessidade, descrição e objetivo do projeto, necessidades adicionais, prazo, faixa de investimento (opcional), nome, e-mail, empresa (opcional) e telefone (opcional). Nenhum dado é coletado automaticamente para fins de rastreamento, publicidade ou análise de comportamento.",
             en: "The only personal data involved is what <strong>you provide yourself</strong> in the “Let’s Build Something” form: type of need, project description and goal, additional needs, timeline, investment range (optional), name, email, company (optional) and phone (optional). No data is collected automatically for tracking, advertising or behavior analysis." } },
      { h: { pt: "3. Como o formulário funciona", en: "3. How the form works" },
        p: { pt: "Ao enviar o formulário, os dados são transmitidos ao <strong>Formspree</strong>, serviço de envio de formulários que encaminha a solicitação para o e-mail profissional contatovitoriacavallaro@gmail.com (caixa hospedada no Gmail). Este site <strong>não mantém banco de dados próprio</strong> de visitantes; o Formspree processa o envio e pode reter registros da submissão conforme as políticas dele.",
             en: "When you submit the form, your data is transmitted to <strong>Formspree</strong>, a form-sending service that forwards the request to the professional email contatovitoriacavallaro@gmail.com (inbox hosted on Gmail). This website <strong>keeps no visitor database of its own</strong>; Formspree processes the submission and may retain submission records under its own policies." } },
      { h: { pt: "4. Finalidade e base legal", en: "4. Purpose and legal basis" },
        p: { pt: "Os dados são usados exclusivamente para <strong>responder à sua solicitação</strong>, entender o projeto e, se for o caso, elaborar uma proposta. O tratamento se apoia no seu <strong>consentimento</strong> (art. 7º, I, da LGPD — Lei nº 13.709/2018), manifestado ao marcar a caixa de concordância e enviar o formulário, e nas tratativas preliminares de um possível contrato (art. 7º, V).",
             en: "Your data is used exclusively to <strong>reply to your request</strong>, understand the project and, where applicable, prepare a proposal. Processing relies on your <strong>consent</strong> (Art. 7, I, of Brazil’s LGPD — Law No. 13,709/2018), given by checking the consent box and submitting the form, and on preliminary steps toward a possible contract (Art. 7, V)." } },
      { h: { pt: "5. Quem tem acesso", en: "5. Who has access" },
        p: { pt: "Somente Vitória Cavallaro tem acesso às mensagens recebidas. Os dados <strong>não são vendidos, alugados ou compartilhados</strong> com terceiros para fins de marketing. Os únicos serviços externos envolvidos são o Formspree (envio do formulário), o Gmail (caixa de entrada de destino) e o serviço de fontes do Google (Google Fonts), que pode receber dados técnicos de conexão (como endereço IP) ao carregar as fontes da página, conforme as políticas do próprio Google.",
             en: "Only Vitória Cavallaro has access to received messages. Data is <strong>never sold, rented or shared</strong> with third parties for marketing. The only external services involved are Formspree (form delivery), Gmail (destination inbox) and Google Fonts, which may receive technical connection data (such as IP address) when loading the page fonts, under Google’s own policies." } },
      { h: { pt: "6. Retenção e descarte", en: "6. Retention and disposal" },
        p: { pt: "As mensagens são mantidas na caixa de e-mail pelo tempo necessário ao atendimento da solicitação e a eventuais obrigações legais. Encerrada a finalidade, os dados são excluídos. Você pode pedir a exclusão a qualquer momento pelo e-mail de contato.",
             en: "Messages are kept in the email inbox for as long as needed to handle the request and meet any legal obligations. Once the purpose ends, the data is deleted. You may request deletion at any time via the contact email." } },
      { h: { pt: "7. Seus direitos (LGPD)", en: "7. Your rights (LGPD)" },
        p: { pt: "Conforme o art. 18 da LGPD, você pode solicitar: confirmação e acesso aos dados; correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade; informação sobre compartilhamentos; e revogação do consentimento. Para exercer qualquer direito, escreva para <strong>contatovitoriacavallaro@gmail.com</strong>. Você também pode peticionar à Autoridade Nacional de Proteção de Dados (ANPD).",
             en: "Under Art. 18 of the LGPD, you may request: confirmation and access to your data; correction of incomplete or outdated data; anonymization, blocking or deletion of unnecessary data; portability; information about sharing; and withdrawal of consent. To exercise any right, write to <strong>contatovitoriacavallaro@gmail.com</strong>. You may also petition Brazil’s National Data Protection Authority (ANPD)." } },
      { h: { pt: "8. Segurança", en: "8. Security" },
        p: { pt: "São adotadas medidas razoáveis de proteção, como o uso de caixa de e-mail com autenticação reforçada e o princípio da minimização: este site não mantém banco de dados de visitantes. Nenhum sistema é absolutamente seguro; em caso de incidente relevante, os titulares afetados serão comunicados conforme a LGPD.",
             en: "Reasonable safeguards are adopted, such as an email account with strengthened authentication and data minimization: this website keeps no visitor database. No system is absolutely secure; in the event of a relevant incident, affected data subjects will be notified as required by the LGPD." } },
      { h: { pt: "9. Alterações desta política", en: "9. Changes to this policy" },
        p: { pt: "Se novos serviços, ferramentas de análise ou funcionalidades forem adicionados ao site, esta política será revisada e a data de atualização, alterada. Recomendamos revisitá-la periodicamente.",
             en: "If new services, analytics tools or features are added to the website, this policy will be revised and the update date changed. We recommend revisiting it periodically." } }
    ]
  },
  cookies: {
    title: { pt: "Política de Cookies", en: "Cookie Policy" },
    sections: [
      { h: { pt: "1. O que são cookies", en: "1. What cookies are" },
        p: { pt: "Cookies são pequenos arquivos que sites podem gravar no seu navegador para lembrar preferências, medir audiência ou veicular publicidade. Tecnologias semelhantes incluem armazenamento local (localStorage) e pixels de rastreamento.",
             en: "Cookies are small files websites may store in your browser to remember preferences, measure audiences or serve advertising. Similar technologies include local storage (localStorage) and tracking pixels." } },
      { h: { pt: "2. O que este site utiliza", en: "2. What this website uses" },
        p: { pt: "Este portfólio <strong>não utiliza cookies de rastreamento, publicidade ou análise</strong> (sem Google Analytics ou ferramentas equivalentes) e <strong>não salva preferências</strong> no seu navegador: as escolhas de tema (claro/escuro) e idioma (PT/EN) valem apenas durante a visita atual e são esquecidas ao fechar a página. Por isso, não há banner de consentimento de cookies — não há o que consentir.",
             en: "This portfolio <strong>does not use tracking, advertising or analytics cookies</strong> (no Google Analytics or similar tools) and <strong>does not save preferences</strong> in your browser: theme (light/dark) and language (PT/EN) choices apply only during the current visit and are forgotten when you close the page. That is why there is no cookie consent banner — there is nothing to consent to." } },
      { h: { pt: "3. Serviços externos", en: "3. External services" },
        p: { pt: "As fontes tipográficas são carregadas do Google Fonts. Ao buscar esses arquivos, o seu navegador se conecta aos servidores do Google, que podem registrar dados técnicos da conexão conforme as políticas do Google. Links para GitHub e LinkedIn levam a sites externos, que possuem suas próprias políticas de cookies e privacidade.",
             en: "Typography fonts are loaded from Google Fonts. When fetching those files, your browser connects to Google’s servers, which may log technical connection data under Google’s policies. Links to GitHub and LinkedIn lead to external websites with their own cookie and privacy policies." } },
      { h: { pt: "4. Como gerenciar cookies", en: "4. Managing cookies" },
        p: { pt: "Você pode bloquear ou apagar cookies nas configurações do seu navegador a qualquer momento. Como este site não depende de cookies, o bloqueio não prejudica a navegação nem o formulário de contato.",
             en: "You can block or delete cookies in your browser settings at any time. Since this website does not depend on cookies, blocking them will not affect browsing or the contact form." } },
      { h: { pt: "5. Alterações", en: "5. Changes" },
        p: { pt: "Se ferramentas de análise ou qualquer tecnologia de rastreamento forem adotadas no futuro, esta política será atualizada antes do uso, com a descrição das categorias e finalidades, e mecanismos de consentimento serão implementados quando exigidos.",
             en: "If analytics tools or any tracking technology are adopted in the future, this policy will be updated before use, describing categories and purposes, and consent mechanisms will be implemented where required." } }
    ]
  },
  terms: {
    title: { pt: "Termos de Uso", en: "Terms of Use" },
    sections: [
      { h: { pt: "1. Objeto", en: "1. Purpose" },
        p: { pt: "Este site é o portfólio profissional de <strong>Vitória Cavallaro</strong> (Tecnologias e Soluções), destinado a apresentar áreas de atuação, projetos e canais de contato. Ao navegar, você concorda com estes termos.",
             en: "This website is the professional portfolio of <strong>Vitória Cavallaro</strong> (Technology &amp; Solutions), presenting areas of practice, projects and contact channels. By browsing, you agree to these terms." } },
      { h: { pt: "2. Propriedade intelectual", en: "2. Intellectual property" },
        p: { pt: "Textos, descrições de projetos, identidade visual e demais conteúdos deste portfólio pertencem a Vitória Cavallaro, salvo indicação em contrário. Marcas e nomes de terceiros citados (como AWS, Amazon Connect, Amazon Lex, GitHub e LinkedIn) pertencem aos seus respectivos titulares e são mencionados apenas para fins descritivos.",
             en: "Texts, project descriptions, visual identity and other content on this portfolio belong to Vitória Cavallaro, unless stated otherwise. Third-party brands and names mentioned (such as AWS, Amazon Connect, Amazon Lex, GitHub and LinkedIn) belong to their respective owners and are referenced for descriptive purposes only." } },
      { h: { pt: "3. Uso permitido", en: "3. Permitted use" },
        p: { pt: "Você pode navegar, compartilhar o link do portfólio e citar trechos com atribuição. Não é permitido copiar o conteúdo para se passar pela autora, usar os projetos como se fossem seus, nem empregar meios automatizados abusivos que prejudiquem o funcionamento do site.",
             en: "You may browse, share the portfolio link and quote excerpts with attribution. You may not copy content to impersonate the author, present the projects as your own, or use abusive automated means that harm the website’s operation." } },
      { h: { pt: "4. Projetos e demonstrações", en: "4. Projects and demos" },
        p: { pt: "As descrições de projetos refletem o estado real de cada iniciativa na data de publicação, incluindo status (em desenvolvimento, concluído, em produção ou arquivado) e pendências. Demonstrações e repositórios externos seguem as licenças e regras próprias de cada plataforma.",
             en: "Project descriptions reflect the real state of each initiative at publication, including status (in development, completed, in production or archived) and pending items. External demos and repositories follow the licenses and rules of each platform." } },
      { h: { pt: "5. Formulário de contato", en: "5. Contact form" },
        p: { pt: "O formulário “Let’s Build Something” envia sua solicitação pelo serviço Formspree direto ao e-mail profissional; o conteúdo enviado é de sua responsabilidade. O envio da solicitação é totalmente gratuito e não cria obrigação de contratação. O retorno é feito manualmente em até 48 horas, pelo e-mail ou pelo telefone informado no formulário. Envie apenas informações verdadeiras e que você tenha o direito de compartilhar; não inclua senhas ou dados sensíveis de terceiros.",
             en: "The “Let’s Build Something” form sends your request through the Formspree service directly to the professional email; the content you send is your responsibility. Sending a request is completely free and creates no obligation to hire. Replies are sent manually within 48 hours, to the email or phone number provided in the form. Send only truthful information you have the right to share; do not include passwords or third-party sensitive data." } },
      { h: { pt: "6. Limitação de responsabilidade", en: "6. Limitation of liability" },
        p: { pt: "O conteúdo é fornecido “como está”, com esforço razoável de atualização e precisão, sem garantia de ausência de erros. Links externos são oferecidos por conveniência; não há responsabilidade pelo conteúdo ou pelas práticas de sites de terceiros.",
             en: "Content is provided “as is”, with reasonable effort toward accuracy and updates, without warranty of being error-free. External links are offered for convenience; there is no responsibility for third-party websites’ content or practices." } },
      { h: { pt: "7. Privacidade", en: "7. Privacy" },
        p: { pt: "O tratamento de dados pessoais segue a Política de Privacidade e a Política de Cookies deste site, em conformidade com a LGPD (Lei nº 13.709/2018).",
             en: "Personal data processing follows this website’s Privacy Policy and Cookie Policy, in compliance with Brazil’s LGPD (Law No. 13,709/2018)." } },
      { h: { pt: "8. Alterações e contato", en: "8. Changes and contact" },
        p: { pt: "Estes termos podem ser atualizados a qualquer tempo, com nova data de atualização indicada no documento. Dúvidas: <strong>contatovitoriacavallaro@gmail.com</strong>.",
             en: "These terms may be updated at any time, with a new update date shown in the document. Questions: <strong>contatovitoriacavallaro@gmail.com</strong>." } }
    ]
  }
};

/* ---------------- Textos dinâmicos da interface ---------------- */
var UI = {
  viewDetails: { pt: "Ver detalhes", en: "View details" },
  projectsCount: { pt: "projetos no catálogo", en: "projects in catalog" },
  projectCountOne: { pt: "projeto no catálogo", en: "project in catalog" },
  comingSoon: { pt: "Em breve", en: "Coming soon" },
  all: { pt: "Todos", en: "All" },
  clearFilters: { pt: "Limpar filtros", en: "Clear filters" },
  showing: { pt: "Mostrando", en: "Showing" },
  of: { pt: "de", en: "of" },
  projectsWord: { pt: "projetos", en: "projects" },
  exploreTrack: { pt: "Entrar na trilha", en: "Enter track" },
  howIWork: { pt: "Como eu trabalho", en: "How I work" },
  catalogOf: { pt: "Catálogo de projetos", en: "Project catalog" },
  comingProject: { pt: "Projeto em breve", en: "Project coming soon" },
  problem: { pt: "Problema identificado", en: "Problem identified" },
  solution: { pt: "Solução desenvolvida", en: "Solution developed" },
  objective: { pt: "Objetivo", en: "Goal" },
  architecture: { pt: "Arquitetura", en: "Architecture" },
  techWhy: { pt: "Tecnologias e justificativas", en: "Technologies and rationale" },
  implementation: { pt: "Implementação", en: "Implementation" },
  tests: { pt: "Testes", en: "Testing" },
  results: { pt: "Resultados", en: "Results" },
  media: { pt: "Mídia e demonstração", en: "Media and demo" },
  mediaText: { pt: "Diagrama de arquitetura da solução. Capturas de tela e vídeo de demonstração serão adicionados conforme o projeto evolui.", en: "Solution architecture diagram. Screenshots and a demo video will be added as the project evolves." },
  status: { pt: "Status", en: "Status" },
  githubProfile: { pt: "Ver GitHub", en: "View GitHub" },
  repoNote: { pt: "Repositório público em preparação — acompanhe pelo GitHub.", en: "Public repository in preparation — follow along on GitHub." },
  featuredBadge: { pt: "Projeto em destaque", en: "Featured project" },
  seeInTrack: { pt: "Ver no catálogo da trilha", en: "View in track catalog" },
  comingText: { pt: "O projeto em destaque desta trilha está em preparação e será publicado aqui e no catálogo da trilha, com detalhes completos.", en: "This track's featured project is in preparation and will be published here and in the track catalog, with full details." },
  stepOf: { pt: "Etapa", en: "Step" },
  stepNames: {
    pt: ["Tipo de necessidade", "Descrição do projeto", "Seus dados de contato"],
    en: ["Type of need", "Project description", "Your contact details"]
  },
  errNeedType: { pt: "Selecione o tipo de necessidade para continuar.", en: "Select the type of need to continue." },
  errDescription: { pt: "Descreva o problema com pelo menos 20 caracteres.", en: "Describe the problem in at least 20 characters." },
  errObjective: { pt: "Conte o objetivo do projeto (mínimo de 10 caracteres).", en: "Tell us the project goal (at least 10 characters)." },
  errDeadline: { pt: "Selecione quando você precisa.", en: "Select when you need it." },
  errName: { pt: "Informe seu nome.", en: "Please enter your name." },
  errEmail: { pt: "Informe um e-mail válido para retorno.", en: "Enter a valid email for the reply." },
  errPhone: { pt: "Confira o telefone informado ou deixe o campo vazio.", en: "Check the phone number or leave the field empty." },
  errConsent: { pt: "É preciso concordar com o uso dos dados e com o retorno por e-mail ou telefone para enviar.", en: "You need to agree to the use of your data and to the reply by email or phone to send." },
  errGenericTitle: { pt: "Algo não saiu como esperado", en: "Something did not go as expected" },
  errGeneric: { pt: "Revise os campos destacados e tente novamente. Se preferir, escreva direto para contatovitoriacavallaro@gmail.com.", en: "Review the highlighted fields and try again. If you prefer, write directly to contatovitoriacavallaro@gmail.com." },
  successTitle: { pt: "Solicitação enviada!", en: "Request sent!" },
  successText: { pt: "Sua solicitação chegou ao meu e-mail profissional. O retorno acontece em até 48 horas, pelo e-mail ou telefone que você informou. Obrigada pelo contato!", en: "Your request has reached my professional email. You will receive a reply within 48 hours, by the email or phone you provided. Thank you for getting in touch!" },
  copyMessage: { pt: "Copiar mensagem", en: "Copy message" },
  copied: { pt: "Mensagem copiada!", en: "Message copied!" },
  openEmailAgain: { pt: "Abrir e-mail novamente", en: "Open email again" }
};
function t(obj) { return obj[state.lang] || obj.pt; }
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ================= Renderização: trilhas e catálogo ================= */
function projectsOfTrack(trackId) {
  return PROJECTS.filter(function (p) { return p.track === trackId; });
}
function renderTracks() {
  var grid = document.getElementById("trackGrid");
  grid.innerHTML = TRACK_ORDER.map(function (id) {
    var tr = TRACKS[id];
    var count = projectsOfTrack(id).length;
    var subs = tr.subs.map(function (s) { return '<span class="chip">' + esc(t(s)) + "</span>"; }).join("");
    var countLabel = count > 0
      ? count + " " + t(count === 1 ? UI.projectCountOne : UI.projectsCount)
      : t(UI.comingSoon);
    return '<button type="button" class="track-card" data-track="' + id + '">' +
      '<span class="track-icon">' + ICONS[tr.icon] + "</span>" +
      "<h3>" + esc(t(tr.title)) + "</h3>" +
      "<p>" + esc(t(tr.tagline)) + "</p>" +
      '<span class="track-subs">' + subs + "</span>" +
      '<span class="track-meta"><span class="count">' + esc(countLabel) + '</span>' +
      '<span class="go">' + esc(t(UI.exploreTrack)) + ICONS.arrow + "</span></span>" +
      "</button>";
  }).join("");
  grid.querySelectorAll("[data-track]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openTrack(btn.getAttribute("data-track"));
    });
  });
}
function scrollTopInstant() {
  var de = document.documentElement;
  var prev = de.style.scrollBehavior;
  de.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  requestAnimationFrame(function () { de.style.scrollBehavior = prev; });
}
function renderTrackDetail() {
  var id = state.trackViewId || state.track;
  var tr = TRACKS[id];
  var d = TRACK_DETAILS[id];
  var subs = tr.subs.map(function (s) { return '<span class="chip"><span class="dot"></span>' + esc(t(s)) + "</span>"; }).join("");
  var check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/></svg>';
  document.getElementById("trackDetail").innerHTML =
    '<div class="track-detail-head">' +
      '<span class="track-icon">' + ICONS[tr.icon] + "</span>" +
      "<div><span class=\"section-tag\">" + esc(t({ pt: "Escolha uma trilha", en: "Choose Your Track" })) + "</span>" +
      '<h2 id="trackTitle" tabindex="-1">' + esc(t(tr.title)) + "</h2>" +
      "<p>" + esc(t(tr.tagline)) + "</p></div>" +
    "</div>" +
    '<div class="track-detail-grid">' +
      '<div class="track-about"><h3>' + esc(t(d.aboutTitle)) + "</h3>" +
        d.about.map(function (par) { return "<p>" + esc(t(par)) + "</p>"; }).join("") +
        '<div class="track-subs">' + subs + "</div></div>" +
      '<div class="track-approach"><h3>' + esc(t(UI.howIWork)) + '</h3><ul class="approach-list">' +
        d.approach.map(function (a) { return "<li>" + check + "<span>" + t(a) + "</span></li>"; }).join("") +
      "</ul></div>" +
    "</div>";
}
function showOnlyView(view) {
  document.getElementById("homeView").hidden = view !== "home";
  document.getElementById("trackView").hidden = view !== "track";
  document.getElementById("legalView").hidden = view !== "legal";
}
function openTrack(trackId) {
  state.track = trackId;
  state.trackViewId = trackId;
  state.legalDoc = null;
  state.filters = {};
  showOnlyView("track");
  renderTrackDetail();
  renderCatalog();
  scrollTopInstant();
  var title = document.getElementById("trackTitle");
  if (title) title.focus({ preventScroll: true });
}
function closeTrack() {
  state.trackViewId = null;
  state.legalDoc = null;
  showOnlyView("home");
  var el = document.getElementById("tracks");
  if (el) el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}
function goHomeSection(id) {
  state.trackViewId = null;
  state.legalDoc = null;
  showOnlyView("home");
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
}
document.querySelectorAll("[data-back-tracks]").forEach(function (btn) {
  btn.addEventListener("click", closeTrack);
});
function renderCatalog() {
  var tr = TRACKS[state.track];
  document.getElementById("catalogTitle").textContent = t(UI.catalogOf) + " — " + t(tr.title);
  document.getElementById("catalogDesc").textContent = t(tr.catalogDesc);
  var form = document.getElementById("filtersForm");
  var html = tr.filters.map(function (f) {
    var opts = '<option value="">' + esc(t(UI.all)) + "</option>" + f.options.map(function (o) {
      var sel = state.filters[f.key] === o.v ? " selected" : "";
      return '<option value="' + o.v + '"' + sel + ">" + esc(o[state.lang]) + "</option>";
    }).join("");
    return '<div class="filter-field"><label for="filter-' + f.key + '">' + esc(t(f.label)) + "</label>" +
      '<select id="filter-' + f.key + '" data-filter="' + f.key + '">' + opts + "</select></div>";
  }).join("");
  html += '<div class="filter-field filters-actions"><button type="button" class="clear-btn" id="clearFilters">' +
    esc(t(UI.clearFilters)) + "</button></div>";
  form.innerHTML = html;
  form.querySelectorAll("[data-filter]").forEach(function (sel) {
    sel.addEventListener("change", function () {
      var key = sel.getAttribute("data-filter");
      if (sel.value) state.filters[key] = sel.value; else delete state.filters[key];
      renderProjectGrid();
    });
  });
  document.getElementById("clearFilters").addEventListener("click", function () {
    state.filters = {};
    renderCatalog();
  });
  renderProjectGrid();
}
function filteredProjects() {
  return projectsOfTrack(state.track).filter(function (p) {
    return Object.keys(state.filters).every(function (key) {
      return (p[key] || []).indexOf(state.filters[key]) !== -1;
    });
  });
}
function archFlowHtml(p) {
  var nodes = state.lang === "en" && p.archFlowEn ? p.archFlowEn : (p.archFlow || []);
  return '<div class="arch-flow" aria-hidden="true">' + nodes.map(function (n, i) {
    return (i > 0 ? '<span class="arch-arrow">→</span>' : "") +
      '<span class="arch-node' + (i === 1 || i === 2 ? " hl" : "") + '">' + esc(n) + "</span>";
  }).join("") + "</div>";
}
function projectCardHtml(p, featured) {
  var st = STATUS[p.status];
  var tech = p.techLabels.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("");
  return '<article class="project-card">' +
    '<div class="project-media">' + archFlowHtml(p) + "</div>" +
    '<div class="project-body">' +
      '<div class="project-top"><span class="project-area">' + esc(t(TRACKS[p.track].title)) + "</span>" +
      '<span class="status-badge ' + st.cls + '"><span class="dot"></span>' + esc(t(st)) + "</span></div>" +
      "<h4>" + esc(t(p.title)) + "</h4>" +
      (featured
        ? "<p><strong style=\"color:var(--text)\">" + esc(t(UI.problem)) + ":</strong> " + esc(t(p.problem).split(":")[0]) + ".</p>" +
          "<p><strong style=\"color:var(--text)\">" + esc(t(UI.solution)) + ":</strong> " + esc(t(p.summary)) + "</p>"
        : "<p>" + esc(t(p.summary)) + "</p>") +
      '<div class="project-tech">' + tech + "</div>" +
      '<div class="project-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-open-project="' + p.id + '">' + esc(t(UI.viewDetails)) + ICONS.arrow + "</button>" +
        (p.github
          ? '<a class="btn btn-ghost btn-sm" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + ICONS.github + "GitHub</a>"
          : "") +
      "</div>" +
    "</div></article>";
}
function renderProjectGrid() {
  var grid = document.getElementById("projectGrid");
  var all = projectsOfTrack(state.track);
  var list = filteredProjects();
  document.getElementById("catalogCount").textContent =
    t(UI.showing) + " " + list.length + " " + t(UI.of) + " " + all.length + " " + t(UI.projectsWord);
  if (list.length === 0) {
    var tr = TRACKS[state.track];
    var isEmptyCatalog = all.length === 0;
    grid.innerHTML = '<div class="empty-state">' +
      '<div class="empty-icon">' + ICONS.rocket + "</div>" +
      "<h4>" + esc(isEmptyCatalog ? t(tr.emptyTitle) : t(UI.comingSoon) === "Em breve" ? "Nenhum projeto com esses filtros" : "No projects match these filters") + "</h4>" +
      "<p>" + esc(isEmptyCatalog ? t(tr.emptyText) : (state.lang === "pt"
        ? "Nenhum projeto desta trilha combina com todos os filtros selecionados. Tente remover algum filtro."
        : "No project in this track matches all selected filters. Try removing a filter.")) + "</p>" +
      (isEmptyCatalog
        ? '<button type="button" class="btn btn-primary btn-sm" id="emptyContact">' + esc(state.lang === "pt" ? "Propor um projeto" : "Propose a project") + ICONS.arrow + "</button>"
        : '<button type="button" class="btn btn-primary btn-sm" id="emptyClear">' + esc(t(UI.clearFilters)) + "</button>") +
      "</div>";
    var ec = document.getElementById("emptyClear");
    if (ec) ec.addEventListener("click", function () { state.filters = {}; renderCatalog(); });
    var ect = document.getElementById("emptyContact");
    if (ect) ect.addEventListener("click", function () { goHomeSection("contact"); });
    return;
  }
  grid.innerHTML = list.map(function (p) { return projectCardHtml(p, false); }).join("");
  bindProjectButtons(grid);
}
function bindProjectButtons(scope, viaTrack) {
  scope.querySelectorAll("[data-open-project]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-open-project");
      if (viaTrack) {
        var proj = PROJECTS.filter(function (x) { return x.id === id; })[0];
        if (proj) openTrack(proj.track);
      }
      openProject(id);
    });
  });
}

/* ================= Vitrine (Projects & Solutions) ================= */
function renderFeatured() {
  var grid = document.getElementById("featuredGrid");
  /* Exatamente um destaque por trilha. Para trocar o cartão "em breve"
     de uma trilha por um projeto real, adicione o projeto em PROJECTS
     com featured:true naquela trilha. */
  var html = TRACK_ORDER.map(function (id) {
    var tr = TRACKS[id];
    var featured = projectsOfTrack(id).filter(function (p) { return p.featured; })[0];
    if (featured) return projectCardHtml(featured, true);
    return '<article class="coming-card">' +
      '<span class="track-icon" style="margin-bottom:.4rem">' + ICONS[tr.icon] + "</span>" +
      '<span class="project-area">' + esc(t(tr.title)) + "</span>" +
      "<h4>" + esc(t(UI.comingProject)) + " — " + esc(t(tr.title)) + "</h4>" +
      "<p>" + esc(t(UI.comingText)) + "</p>" +
      '<div><button type="button" class="btn btn-ghost btn-sm" data-goto-track="' + id + '">' +
      esc(t(UI.seeInTrack)) + ICONS.arrow + "</button></div></article>";
  }).join("");
  grid.innerHTML = html;
  bindProjectButtons(grid, true);
  bindTrackLinks(grid);
}
function bindTrackLinks(scope) {
  scope.querySelectorAll("[data-goto-track]").forEach(function (el) {
    if (el.dataset.trackBound) return;
    el.dataset.trackBound = "1";
    el.addEventListener("click", function () {
      openTrack(el.getAttribute("data-goto-track"));
    });
  });
}

/* ================= Stack ================= */
function renderStack() {
  document.getElementById("stackGrid").innerHTML = STACK.map(function (g) {
    var items = g.items.map(function (i) {
      var label = state.lang === "en" && STACK_ITEMS_EN[i] ? STACK_ITEMS_EN[i] : i;
      return '<span class="chip"><span class="dot"></span>' + esc(label) + "</span>";
    }).join("");
    return '<article class="stack-card reveal visible"><span class="stack-icon">' + ICONS[g.icon] + "</span>" +
      "<h4>" + esc(t(g.title)) + '</h4><div class="stack-items">' + items + "</div></article>";
  }).join("");
}

/* ================= Modal de projeto ================= */
var lastFocused = null;
function openProject(id) {
  var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
  if (!p) return;
  lastFocused = document.activeElement;
  var st = STATUS[p.status];
  document.getElementById("modalArea").textContent = t(TRACKS[p.track].title) + " · " + t(p.context);
  document.getElementById("modalTitle").textContent = t(p.title);
  var techChips = p.techLabels.map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("");
  document.getElementById("modalBody").innerHTML =
    '<div class="modal-meta"><span class="status-badge ' + st.cls + '"><span class="dot"></span>' +
      esc(t(UI.status)) + ": " + esc(t(st)) + "</span>" + techChips + "</div>" +
    "<h4>" + esc(t(UI.problem)) + "</h4><p>" + esc(t(p.problem)) + "</p>" +
    "<h4>" + esc(t(UI.objective)) + "</h4><p>" + esc(t(p.objective)) + "</p>" +
    "<h4>" + esc(t(UI.solution)) + "</h4><p>" + esc(t(p.solution)) + "</p>" +
    "<h4>" + esc(t(UI.architecture)) + '</h4><div class="modal-arch">' + archFlowHtml(p) + "</div>" +
    '<p style="margin-top:.9rem">' + esc(t(p.architecture)) + "</p>" +
    "<h4>" + esc(t(UI.techWhy)) + "</h4><ul>" +
      p.techJustification.map(function (j) { return "<li>" + t(j) + "</li>"; }).join("") + "</ul>" +
    "<h4>" + esc(t(UI.implementation)) + "</h4><p>" + esc(t(p.implementation)) + "</p>" +
    "<h4>" + esc(t(UI.tests)) + "</h4><p>" + esc(t(p.tests)) + "</p>" +
    "<h4>" + esc(t(UI.results)) + "</h4><p>" + esc(t(p.results)) + "</p>" +
    "<h4>" + esc(t(UI.media)) + "</h4><p>" + esc(t(UI.mediaText)) + "</p>" +
    '<div class="modal-actions">' +
      (p.github
        ? '<a class="btn btn-primary btn-sm" href="' + p.github + '" target="_blank" rel="noopener noreferrer">' + ICONS.github + "GitHub</a>"
        : '<a class="btn btn-primary btn-sm" href="https://github.com/vitoriacdev" target="_blank" rel="noopener noreferrer">' + ICONS.github + esc(t(UI.githubProfile)) + "</a>" +
          '<span style="align-self:center;color:var(--faint);font-size:.88rem">' + esc(t(UI.repoNote)) + "</span>") +
      '<a class="btn btn-ghost btn-sm" href="#contact" id="modalContact">' +
        esc(state.lang === "pt" ? "Quero algo parecido" : "I want something like this") + ICONS.arrow + "</a>" +
    "</div>";
  var modal = document.getElementById("projectModal");
  modal.hidden = false;
  requestAnimationFrame(function () { modal.classList.add("open"); });
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
  document.getElementById("modalContact").addEventListener("click", function (e) { e.preventDefault(); closeProject(); goHomeSection("contact"); });
}
function closeProject() {
  var modal = document.getElementById("projectModal");
  modal.classList.remove("open");
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused && lastFocused.focus && lastFocused.offsetParent !== null) lastFocused.focus();
  else {
    var tt = document.getElementById("trackTitle");
    if (tt && !document.getElementById("trackView").hidden) tt.focus({ preventScroll: true });
  }
}
document.getElementById("modalClose").addEventListener("click", closeProject);
document.getElementById("projectModal").addEventListener("click", function (e) {
  if (e.target === this) closeProject();
});
document.addEventListener("keydown", function (e) {
  var modal = document.getElementById("projectModal");
  if (modal.hidden) return;
  if (e.key === "Escape") closeProject();
  if (e.key === "Tab") {
    var focusables = modal.querySelectorAll("button, a[href]");
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ================= Documentos legais ================= */
function openLegal(docId) {
  var doc = LEGAL[docId];
  if (!doc) return;
  if (!state.legalDoc) {
    state.savedScroll = window.scrollY;
    state.legalReturn = state.trackViewId ? "track" : "home";
  }
  state.legalDoc = docId;
  showOnlyView("legal");
  document.getElementById("legalTitle").textContent = t(doc.title);
  document.getElementById("legalUpdated").textContent = t(LEGAL_UPDATED);
  document.getElementById("legalBody").innerHTML = doc.sections.map(function (s) {
    return "<h2>" + esc(t(s.h)) + "</h2><p>" + t(s.p) + "</p>";
  }).join("");
  scrollTopInstant();
  document.getElementById("legalTitle").focus({ preventScroll: true });
}
function closeLegal(instant) {
  if (!state.legalDoc) return;
  state.legalDoc = null;
  if (state.legalReturn === "track" && state.trackViewId) showOnlyView("track");
  else showOnlyView("home");
  if (!instant) window.scrollTo({ top: state.savedScroll, behavior: "auto" });
}
document.getElementById("legalBack").addEventListener("click", function () { closeLegal(false); });
document.getElementById("legalHome").addEventListener("click", function () {
  goHomeSection("home");
});
function bindLegalLinks(scope) {
  scope.querySelectorAll("[data-legal]").forEach(function (el) {
    if (el.dataset.legalBound) return;
    el.dataset.legalBound = "1";
    el.addEventListener("click", function (e) {
      e.preventDefault();
      openLegal(el.getAttribute("data-legal"));
    });
  });
}

/* ================= Idioma PT/EN ================= */
function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-pt]").forEach(function (el) {
    el.textContent = lang === "pt" ? el.getAttribute("data-pt") : el.getAttribute("data-en");
  });
  document.querySelectorAll("[data-pt-html]").forEach(function (el) {
    el.innerHTML = lang === "pt" ? el.getAttribute("data-pt-html") : el.getAttribute("data-en-html");
  });
  document.querySelectorAll("[data-pt-ph]").forEach(function (el) {
    el.setAttribute("placeholder", lang === "pt" ? el.getAttribute("data-pt-ph") : el.getAttribute("data-en-ph"));
  });
  document.querySelectorAll("[data-pt-aria]").forEach(function (el) {
    el.setAttribute("aria-label", lang === "pt" ? el.getAttribute("data-pt-aria") : el.getAttribute("data-en-aria"));
  });
  document.getElementById("langPt").setAttribute("aria-pressed", String(lang === "pt"));
  document.getElementById("langEn").setAttribute("aria-pressed", String(lang === "en"));
  document.querySelectorAll("[data-lang-set]").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-set") === lang));
  });
  refreshFloatTags();
  renderTracks();
  if (state.trackViewId) renderTrackDetail();
  renderCatalog();
  renderFeatured();
  renderStack();
  updateFormChrome();
  bindLegalLinks(document);
  if (state.legalDoc) openLegal(state.legalDoc);
}
function setLanguage(lang) {
  if (lang === state.lang) return;
  if (reducedMotion()) { applyLanguage(lang); return; }
  document.body.classList.add("lang-fading");
  setTimeout(function () {
    applyLanguage(lang);
    document.body.classList.remove("lang-fading");
  }, 180);
}
document.getElementById("langPt").addEventListener("click", function () { setLanguage("pt"); });
document.getElementById("langEn").addEventListener("click", function () { setLanguage("en"); });
document.querySelectorAll("[data-lang-set]").forEach(function (b) {
  b.addEventListener("click", function () { setLanguage(b.getAttribute("data-lang-set")); });
});

/* ================= Tema claro/escuro ================= */
function setTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("themeIconSun").style.display = theme === "dark" ? "" : "none";
  document.getElementById("themeIconMoon").style.display = theme === "dark" ? "none" : "";
}
document.getElementById("themeToggle").addEventListener("click", function () {
  setTheme(state.theme === "dark" ? "light" : "dark");
});

/* ================= Navegação ================= */
var menuBtn = document.getElementById("menuBtn");
var mobileNav = document.getElementById("mobileNav");
menuBtn.addEventListener("click", function () {
  var open = mobileNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener("click", function (e) {
    mobileNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    var href = a.getAttribute("href");
    if (!href || href.length < 2 || a.hasAttribute("data-legal")) return;
    if (state.trackViewId || state.legalDoc) {
      e.preventDefault();
      goHomeSection(href.slice(1));
    }
  });
});
bindTrackLinks(document);
bindLegalLinks(document);

var toTop = document.getElementById("toTop");
window.addEventListener("scroll", function () {
  toTop.classList.toggle("show", window.scrollY > 600);
}, { passive: true });
toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
});

/* ================= Floating tags ================= */
function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
(function initFloatTags() {
  var wrap = document.getElementById("floatTags");
  var SLOTS = 6;
  var tags = [];
  var used = [];
  function pick() {
    var candidates = FLOAT_POOL[state.lang].filter(function (x) { return used.indexOf(x) === -1; });
    var item = candidates[Math.floor(Math.random() * candidates.length)];
    used.push(item);
    return item;
  }
  for (var i = 0; i < SLOTS; i++) {
    var el = document.createElement("span");
    el.className = "float-tag slot-" + i;
    el.innerHTML = '<span class="dot"></span><span class="tag-label"></span>';
    el.querySelector(".tag-label").textContent = pick();
    wrap.appendChild(el);
    tags.push(el);
  }
  tags.forEach(function (el, i) {
    setTimeout(function () { el.classList.add("show"); }, reducedMotion() ? 0 : 350 + i * 220);
  });
  if (reducedMotion()) return;
  var cursor = 0;
  setInterval(function () {
    var el = tags[cursor % SLOTS];
    cursor++;
    el.classList.remove("show");
    setTimeout(function () {
      var old = el.querySelector(".tag-label").textContent;
      used = used.filter(function (x) { return x !== old; });
      el.querySelector(".tag-label").textContent = pick();
      el.classList.add("show");
    }, 750);
  }, 2600);
})();

/* ================= Reveal on scroll ================= */
(function initReveal() {
  var els = document.querySelectorAll(".reveal");
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

/* ================= Formulário em 3 etapas ================= */
var NEED_LABELS = {
  website: { pt: "Site", en: "Website" },
  system: { pt: "Sistema", en: "System" },
  mobile: { pt: "Aplicação mobile", en: "Mobile app" },
  security: { pt: "Segurança", en: "Security" },
  cloud: { pt: "Cloud", en: "Cloud" },
  other: { pt: "Outro", en: "Other" }
};
function fieldWrap(id) { return document.querySelector('[data-field="' + id + '"]'); }
function setFieldError(id, message) {
  var wrap = fieldWrap(id);
  if (!wrap) return;
  var err = wrap.querySelector(".error-msg");
  if (message) {
    wrap.classList.add("invalid");
    if (err) err.textContent = message;
    var input = wrap.querySelector("input,textarea,select");
    if (input) input.setAttribute("aria-invalid", "true");
  } else {
    wrap.classList.remove("invalid");
    if (err) err.textContent = "";
    var input2 = wrap.querySelector("input,textarea,select");
    if (input2) input2.removeAttribute("aria-invalid");
  }
}
function validateStep(step) {
  var ok = true, firstBad = null;
  function fail(id, msg, focusEl) {
    ok = false;
    if (id) setFieldError(id, msg);
    if (!firstBad && focusEl) firstBad = focusEl;
  }
  if (step === 1) {
    var chosen = document.querySelector('input[name="needType"]:checked');
    var err = document.getElementById("needTypeError");
    if (!chosen) {
      err.textContent = t(UI.errNeedType);
      err.style.display = "block";
      ok = false;
      firstBad = document.querySelector('input[name="needType"]');
    } else {
      err.style.display = "none";
    }
  }
  if (step === 2) {
    var desc = document.getElementById("fDescription");
    var obj = document.getElementById("fObjective");
    var dl = document.getElementById("fDeadline");
    if (desc.value.trim().length < 20) fail("description", t(UI.errDescription), desc); else setFieldError("description", "");
    if (obj.value.trim().length < 10) fail("objective", t(UI.errObjective), obj); else setFieldError("objective", "");
    if (!dl.value) fail("deadline", t(UI.errDeadline), dl); else setFieldError("deadline", "");
  }
  if (step === 3) {
    var name = document.getElementById("fName");
    var email = document.getElementById("fEmail");
    var phone = document.getElementById("fPhone");
    var consent = document.getElementById("fConsent");
    if (name.value.trim().length < 2) fail("name", t(UI.errName), name); else setFieldError("name", "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) fail("email", t(UI.errEmail), email); else setFieldError("email", "");
    var digits = phone.value.replace(/\D/g, "");
    if (phone.value.trim() && (digits.length < 8 || digits.length > 15)) fail("phone", t(UI.errPhone), phone); else setFieldError("phone", "");
    var cerr = document.getElementById("errConsent");
    if (!consent.checked) {
      cerr.textContent = t(UI.errConsent);
      cerr.style.display = "block";
      ok = false;
      if (!firstBad) firstBad = consent;
    } else {
      cerr.style.display = "none";
    }
  }
  if (!ok && firstBad) firstBad.focus();
  return ok;
}
function updateFormChrome() {
  document.querySelectorAll(".form-step").forEach(function (fs) {
    fs.classList.toggle("active", Number(fs.getAttribute("data-step")) === state.formStep);
  });
  document.querySelectorAll(".form-progress .seg").forEach(function (seg) {
    seg.classList.toggle("done", Number(seg.getAttribute("data-seg")) <= state.formStep);
  });
  document.getElementById("formStepLabel").innerHTML =
    esc(t(UI.stepOf)) + " <strong>" + state.formStep + " / 3</strong> — " +
    esc(UI.stepNames[state.lang][state.formStep - 1]);
  document.getElementById("formBack").style.display = state.formStep > 1 ? "" : "none";
  document.getElementById("formNext").style.display = state.formStep < 3 ? "" : "none";
  document.getElementById("formSubmit").style.display = state.formStep === 3 ? "" : "none";
}
function goToStep(step) {
  state.formStep = step;
  updateFormChrome();
  var heading = document.querySelector('.form-step[data-step="' + step + '"] h3');
  if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
}
document.getElementById("formNext").addEventListener("click", function () {
  if (validateStep(state.formStep)) goToStep(state.formStep + 1);
});
document.getElementById("formBack").addEventListener("click", function () {
  goToStep(state.formStep - 1);
});
document.querySelectorAll('input[name="needType"]').forEach(function (r) {
  r.addEventListener("change", function () {
    document.getElementById("needTypeError").style.display = "none";
  });
});
["fDescription", "fObjective", "fDeadline", "fName", "fEmail", "fPhone"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", function () {
    var wrap = this.closest("[data-field]");
    if (wrap) setFieldError(wrap.getAttribute("data-field"), "");
  });
});

function selectLabel(id) {
  var sel = document.getElementById(id);
  if (!sel.value) return "";
  var opt = sel.options[sel.selectedIndex];
  return opt.getAttribute(state.lang === "pt" ? "data-pt" : "data-en") || opt.textContent;
}
function buildMessage() {
  var pt = state.lang === "pt";
  var need = document.querySelector('input[name="needType"]:checked');
  var lines = [];
  lines.push(pt ? "Olá, Vitória!" : "Hello, Vitória!");
  lines.push("");
  lines.push(pt ? "Quero conversar sobre um projeto. Seguem os detalhes:" : "I would like to discuss a project. Here are the details:");
  lines.push("");
  lines.push((pt ? "Tipo de necessidade: " : "Type of need: ") + (need ? t(NEED_LABELS[need.value]) : ""));
  lines.push("");
  lines.push((pt ? "Descrição do problema:" : "Problem description:"));
  lines.push(document.getElementById("fDescription").value.trim());
  lines.push("");
  lines.push((pt ? "Objetivo do projeto:" : "Project goal:"));
  lines.push(document.getElementById("fObjective").value.trim());
  var needs = document.getElementById("fNeeds").value.trim();
  if (needs) { lines.push(""); lines.push(pt ? "Necessidades adicionais:" : "Additional needs:"); lines.push(needs); }
  lines.push("");
  lines.push((pt ? "Prazo: " : "Timeline: ") + selectLabel("fDeadline"));
  var budget = selectLabel("fBudget");
  if (budget) lines.push((pt ? "Faixa de investimento: " : "Investment range: ") + budget);
  lines.push("");
  lines.push("—");
  lines.push((pt ? "Nome: " : "Name: ") + document.getElementById("fName").value.trim());
  lines.push((pt ? "E-mail: " : "Email: ") + document.getElementById("fEmail").value.trim());
  var company = document.getElementById("fCompany").value.trim();
  if (company) lines.push((pt ? "Empresa: " : "Company: ") + company);
  var phone = document.getElementById("fPhone").value.trim();
  if (phone) lines.push((pt ? "Telefone: " : "Phone: ") + phone);
  var subject = (pt ? "[Portfólio] Novo projeto — " : "[Portfolio] New project — ") +
    (need ? t(NEED_LABELS[need.value]) : "") + " · " + document.getElementById("fName").value.trim();
  return { subject: subject, body: lines.join("\n") };
}
function showFeedback(kind, title, text, actionsHtml) {
  var fb = document.getElementById("formFeedback");
  fb.className = "form-feedback show " + kind;
  fb.innerHTML = "<strong>" + esc(title) + "</strong>" + esc(text) +
    (actionsHtml ? '<div class="fb-actions">' + actionsHtml + "</div>" : "");
  fb.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
}
document.getElementById("buildForm").addEventListener("submit", function (e) {
  e.preventDefault();
  /* Antiabuso básico: honeypot preenchido ou envio rápido demais
     (menos de 3s desde a abertura da página) é tratado como robô. */
  var honeypot = document.getElementById("hpWebsite").value;
  var tooFast = Date.now() - state.formStartedAt < 3000;
  if (honeypot || tooFast) {
    showFeedback("error", t(UI.errGenericTitle), t(UI.errGeneric));
    return;
  }
  for (var s = 1; s <= 3; s++) {
    if (!validateStep(s)) {
      goToStep(s);
      showFeedback("error", t(UI.errGenericTitle), t(UI.errGeneric));
      return;
    }
  }
  var msg = buildMessage();
  if (FORM_CONFIG.mode === "endpoint" && FORM_CONFIG.endpoint) {
    /* Caminho futuro: serviço de envio de formulários. */
    fetch(FORM_CONFIG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ subject: msg.subject, message: msg.body })
    }).then(function (r) {
      if (!r.ok) throw new Error("send failed");
      showFeedback("success", t(UI.successTitle), t(UI.successText));
    }).catch(function () {
      showFeedback("error", t(UI.errGenericTitle), t(UI.errGeneric));
    });
    return;
  }
  var mailto = "mailto:" + FORM_CONFIG.email +
    "?subject=" + encodeURIComponent(msg.subject) +
    "&body=" + encodeURIComponent(msg.body);
  var actions =
    '<a class="btn btn-primary btn-sm" href="' + mailto + '">' + esc(t(UI.openEmailAgain)) + "</a>" +
    '<button type="button" class="btn btn-ghost btn-sm" id="copyMsgBtn">' + esc(t(UI.copyMessage)) + "</button>";
  showFeedback("success", t(UI.successTitle), t(UI.successText), actions);
  var copyBtn = document.getElementById("copyMsgBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = msg.subject + "\n\n" + msg.body;
      function done() { copyBtn.textContent = t(UI.copied); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      }
    });
  }
  var mailLink = document.createElement("a");
  mailLink.href = mailto;
  document.body.appendChild(mailLink);
  mailLink.click();
  mailLink.remove();
});

/* ================= Inicialização ================= */
document.getElementById("yearNow").textContent = String(new Date().getFullYear());
setTheme("dark");
renderTracks();
renderCatalog();
renderFeatured();
renderStack();
updateFormChrome();
bindLegalLinks(document);
bindTrackLinks(document);
