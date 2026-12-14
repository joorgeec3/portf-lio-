/**
 * Direção visual: Museu de Movimento — minimalismo editorial, branco calcário,
 * tipografia ampla e um avatar reativo como peça protagonista.
 */
import { AnimatePresence, motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CircleArrowDown,
  Code2,
  Layers3,
  Instagram,
  MessageCircle,
  Menu,
  MoveDownRight,
  MousePointer2,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const LANGUAGE_OPTIONS = [
  { value: "pt-BR", label: "Português" },
  { value: "pt-PT", label: "Português de Portugal" },
  { value: "en", label: "Inglês" },
  { value: "es", label: "Espanhol" },
  { value: "fr", label: "Francês" },
  { value: "de", label: "Alemão" },
] as const;
type LanguageCode = (typeof LANGUAGE_OPTIONS)[number]["value"];
type Copy = Record<string, string>;

const COPY: Record<LanguageCode, Copy> = {
  "pt-BR": {
    project4Category: "Site de estética e cursos",
    project4Desc: "Website com páginas de tratamentos, cursos e agendamentos, criado para a Bella Beauty Brazil em Brisbane.",
    project5Category: "Website para clínica de estética",
    project5Desc: "Prévia digital para apresentar os tratamentos, valorizar a clínica e facilitar o contato.",
    project6Category: "Site de saúde integrativa",
    project6Desc: "Website da ALL Integrative para acompanhamento farmacêutico, serviços e jornada de atendimento.",
    project7Category: "Site de estética e bem-estar",
    project7Desc: "Site do Studio Mariane Brito, em Lisboa, com massagens, tratamentos e informações de agendamento.",
    project8Category: "Plataforma de turismo e reservas",
    project8Desc: "Projeto InslandTour de destinos, passeios, transportes e experiências em Morro de São Paulo e Boipeba.",
    project9Category: "Site de turismo e experiências",
    project9Desc: "Site da Marian Travel Experience para apresentar viagens, experiências e formas de contato.",
    projectGroupBeauty: "Beleza, cosméticos e estética",
    projectGroupTravel: "Viagens e turismo",
    projectGroupHealth: "Saúde e bem-estar",
    projectGroupsNav: "Explorar por categoria",
    project10Category: "Site profissional de beleza",
    project10Desc: "Site da Jarlene Chaves Beauty para apresentar a marca, os serviços e o contato.",
    project11Category: "Site de extensões capilares",
    project11Desc: "Site da Hair Brazil Extensions para apresentar a marca, os serviços e as formas de contato.",
    project12Category: "Site de spa e bem-estar",
    project12Desc: "Site do Le Jardin Spa para apresentar manicure, pedicure, podologia, massagens e experiências de relaxamento.",
    project13Category: "Site de manicure, pedicure e unhas",
    project13Desc: "Site da Josyenne Rodrigues Nails em Jacksonville, com alongamentos de unhas, manicure, pedicure e agendamentos online.",
    project14Category: "Site de estética, saúde e bem-estar",
    project14Desc: "Site da Silvia Braga — Fênix Spa, com tratamentos faciais e corporais, cuidados de bem-estar e informações para agendamento.",
    projectPreview: "PRÉVIA ONLINE",
    projectCode: "PROJETO NO GITHUB",
    projectInDev: "EM DESENVOLVIMENTO",
    viewDetails: "Ver detalhes",
    closeDetails: "Fechar detalhes",
    repoNoLink: "Projeto documentado no GitHub. Não há uma demonstração pública confirmada para abrir aqui.",

    navServices: "Serviços", navProjects: "Projetos", navFeedback: "Feedbacks", navProcess: "Como funciona", navContact: "Contato", navAbout: "Por trás da Nexcode", aboutTitle: "Por trás da Nexcode", aboutGreeting: "Olá, me chamo Jorge Henrique", aboutBody1: "A Nexcode nasceu da minha paixão pela tecnologia e pela vontade de transformar ideias em soluções digitais que realmente façam a diferença.", aboutBody2: "Por trás de cada projeto existe um profissional que acredita que a tecnologia deve ir além do visual: precisa resolver problemas, facilitar processos e gerar resultados.", aboutBody3: "Cada trabalho é desenvolvido com atenção aos detalhes, dedicação e compromisso com aquilo que o cliente realmente precisa.", aboutSignatureRole: "Fundador e desenvolvedor da Nexcode Systems.", railReviews: "AVALIAÇÕES", reviewsEyebrow: "AVALIAÇÕES NO GOOGLE", reviewsTitle: "Ver avaliações", reviewsCta: "Deixar avaliação", reviewsStarsLabel: "5 de 5 estrelas",
    chooseLanguage: "Escolher idioma", letsTalk: "Vamos conversar", openMenu: "Abrir menu", closeMenu: "Fechar menu", mobileReferences: "Feedbacks",
    heroKicker: "SITES • SISTEMAS • APLICATIVOS", heroWord1: "DIGITAL", heroWord2: "PARA", heroWord3: "SER LEMBRADO.",
    heroIntro: "Crio sites, sistemas e aplicativos sob medida, sem complicação. Você me explica sua ideia e eu cuido de todo o processo até a entrega.",
    heroOnline: "Atendimento online para clientes no Brasil e em qualquer lugar do mundo.", heroSignature: "NEXCODE SYSTEMS",
    heroBottom: "Seu serviço atrai e", heroBottomStrong: "seu site fecha a venda.",
    ctaServices: "Ver serviços", ctaProjects: "Ver meus projetos", ctaQuestions: "Dúvidas", ctaReferences: "Ver feedbacks", ctaIdea: "Contar minha ideia",
    railPortfolio: "PORTFÓLIO", railWhat: "O QUE EU FAÇO", railProcess: "COMO FUNCIONA", railSelection: "SELEÇÃO", railFeedback: "DEPOIMENTO", railQuestions: "DÚVIDAS", railContact: "CONTATO", railAbout: "SOBRE",
    presenceEyebrow: "PRESENÇA QUE FUNCIONA", introTitle: "Design e código para negócios que não querem passar despercebidos.", introStatement: "Cada projeto começa com clareza de objetivo e termina em uma experiência que parece natural para quem usa — e impossível de ignorar para quem vê.",
    specialty1Title: "Sites e presença digital", specialty1Desc: "Para apresentar sua marca, seus serviços e seus produtos de forma clara e profissional.", specialty1a: "Criação de Sites Portfólio", specialty1b: "Criação de E-Commerce", specialty1c: "Criação de Cardápio Digital", specialty1d: "Criação de lojas virtuais", specialty1TermA: "Hospedagem vitalícia", specialty1TermB: "Pagamento único", specialty1TermC: "Sem mensalidades", specialty1TermD: "Pagamento após tudo finalizado",
    specialty2Title: "Automação e conexões", specialty2Desc: "Para aproximar clientes, reduzir tarefas repetitivas e conectar ferramentas do seu negócio.", specialty2a: "Gestão de tráfego pago", specialty2b: "Automação (WhatsApp, Telegram)", specialty2c: "Integração de API", specialty2d: "Atendimento inteligente com IA",
    specialty3Title: "Gestão e sistemas", specialty3Desc: "Ferramentas para acompanhar números, organizar processos e tomar decisões com mais clareza.", specialty3a: "Painel de Gestão Financeira Empresarial", specialty3b: "Dashboard Administrativo e Gerencial", specialty3c: "Sistemas e aplicativos sob medida", specialty3d: "Criação de apps SaaS",
    processEyebrow: "SEM COMPLICAÇÃO", processTitle: "DA SUA IDEIA AO PROJETO PRONTO.", step1Title: "Você conta sua ideia", step1Desc: "Você explica o que precisa, mesmo que ainda esteja no começo.", step2Title: "Eu organizo o projeto", step2Desc: "Eu transformo sua ideia em um caminho claro para tirar tudo do papel.", step3Title: "Você acompanha", step3Desc: "Você acompanha as etapas e participa das decisões importantes.", step4Title: "Tudo pronto", step4Desc: "Você recebe a solução funcionando e pronta para usar.",
    selectionEyebrow: "PROJETOS SELECIONADOS", projectsTitle: "Veja projetos reais sem complicação.", projectsIntro: "Escolha um projeto, veja o resultado e abra o site quando quiser.", projectLive: "PROJETO NO AR", viewProject: "Ver projeto",
    project1Category: "Site profissional", project1Desc: "Site em português simples para apresentar o salão, divulgar seus serviços e facilitar o contato com novas clientes.", project2Category: "Site personalizado", project2Desc: "Site claro e elegante para apresentar serviços, portfólio e caminhos simples para novas reservas.", project3Category: "Site de beleza e atendimento", project3Desc: "Experiência premium para apresentar serviços, fortalecer a marca e facilitar o agendamento online.",
    realReference: "REFERÊNCIA REAL · MARA HAIR", feedbackTitle: "O que uma cliente disse após receber o projeto.", quote: "“Estou muito feliz com seu trabalho”", maraCaption: "Mensagem recebida após a entrega · Mara Hair", daniCaption: "Feedback visual do projeto · Dani Caye Beauty", cibellyCaption: "Feedback visual do projeto · Cibelly Studio",
    questionsEyebrow: "ANTES DE COMEÇAR", faqTitle: "Dúvidas comuns, respostas simples.", faq1q: "Preciso entender de tecnologia?", faq1a: "Não. Você só precisa explicar o que deseja; eu cuido da parte técnica.", faq2q: "Preciso ter textos e imagens prontos?", faq2a: "Não necessariamente. Podemos organizar o que já existe e definir juntos o que ainda falta.", faq3q: "Como funciona o acompanhamento?", faq3a: "Você acompanha cada etapa com explicações claras e aprova as decisões importantes.", faq4q: "Você atende outros países?", faq4a: "Sim. O atendimento é online para clientes no Brasil e em qualquer lugar do mundo.", faq5q: "Como funciona o orçamento?", faq5a: "Você conta sua ideia e eu entendo o que precisa para preparar uma proposta clara e personalizada.",
    contactEyebrow: "SE A IDEIA IMPORTA, O ACABAMENTO TAMBÉM.", contactTitle: "Vamos criar algo que a sua marca vai querer assinar.", contactDesc: "Você não precisa chegar com tudo definido. Conte-me sobre o seu negócio e eu ajudo a transformar sua ideia em uma solução profissional.", contactCta: "Explicar minha ideia no WhatsApp", footerServices: "Sites · Sistemas · Aplicativos", footerBuilt: "Construído com precisão.", brandAlt: "Símbolo geométrico da marca", avatarAlt: "Cabeça 3D estilizada do desenvolvedor", contactAlt: "Escultura abstrata de anéis interligados", maraAlt: "Captura de tela de uma conversa de WhatsApp com a cliente Mara Hair", daniAlt: "Captura de tela de uma conversa de WhatsApp com a cliente Dani Caye Beauty, incluindo o link do projeto e mensagens de feedback", cibellyAlt: "Captura de tela de mensagens de voz e feedback da cliente Cibelly sobre o projeto entregue",
  },
  "pt-PT": {
    project4Category: "Site de estética e formação",
    project4Desc: "Website com páginas de tratamentos, formação e marcações para a Bella Beauty Brazil, em Brisbane.",
    project5Category: "Website para clínica de estética",
    project5Desc: "Pré-visualização digital dos tratamentos e formas de contacto da clínica.",
    project6Category: "Site de saúde integrativa",
    project6Desc: "Website da ALL Integrative sobre acompanhamento farmacêutico, serviços e percurso do utente.",
    project7Category: "Site de estética e bem-estar",
    project7Desc: "Site do Studio Mariane Brito, em Lisboa, com massagens, tratamentos e informações para marcações.",
    project8Category: "Plataforma de turismo e reservas",
    project8Desc: "Projeto InslandTour com destinos, passeios e transportes em Morro de São Paulo e Boipeba.",
    project9Category: "Site de turismo e experiências",
    project9Desc: "Site da Marian Travel Experience para apresentar viagens, experiências e contactos.",
    projectGroupBeauty: "Beleza, cosméticos e estética",
    projectGroupTravel: "Viagens e turismo",
    projectGroupHealth: "Saúde e bem-estar",
    projectGroupsNav: "Explorar por categoria",
    project10Category: "Site profissional de beleza",
    project10Desc: "Site da Jarlene Chaves Beauty para apresentar a marca, os serviços e os contactos.",
    project11Category: "Site de extensões de cabelo",
    project11Desc: "Site da Hair Brazil Extensions para apresentar a marca, os serviços e os contactos.",
    project12Category: "Website de spa e bem-estar",
    project12Desc: "Website do Le Jardin Spa que apresenta manicure, pedicure, podologia, massagens e experiências de relaxamento.",
    project13Category: "Website de manicure, pedicure e unhas",
    project13Desc: "Website da Josyenne Rodrigues Nails em Jacksonville, com extensões de unhas, manicure, pedicure e marcações online.",
    project14Category: "Website de estética, saúde e bem-estar",
    project14Desc: "Website da Silvia Braga — Fênix Spa, com tratamentos faciais e corporais, cuidados de bem-estar e informações para marcações.",
    projectPreview: "PRÉ-VISUALIZAÇÃO ONLINE",
    projectCode: "PROJETO NO GITHUB",
    projectInDev: "EM DESENVOLVIMENTO",
    viewDetails: "Ver detalhes",
    closeDetails: "Fechar detalhes",
    repoNoLink: "Projeto documentado no GitHub. Ainda não existe demonstração pública confirmada.",

    navServices: "Serviços", navProjects: "Projetos", navFeedback: "Feedbacks", navProcess: "Como funciona", navContact: "Contacto", navAbout: "Por trás da Nexcode", aboutTitle: "Por trás da Nexcode", aboutGreeting: "Olá, chamo-me Jorge Henrique", aboutBody1: "A Nexcode nasceu da minha paixão pela tecnologia e da vontade de transformar ideias em soluções digitais que façam realmente a diferença.", aboutBody2: "Por trás de cada projeto existe um profissional que acredita que a tecnologia deve ir além do visual: precisa de resolver problemas, facilitar processos e gerar resultados.", aboutBody3: "Cada trabalho é desenvolvido com atenção aos detalhes, dedicação e compromisso com aquilo de que o cliente realmente precisa.", aboutSignatureRole: "Fundador e programador da Nexcode Systems.", railReviews: "AVALIAÇÕES", reviewsEyebrow: "AVALIAÇÕES NO GOOGLE", reviewsTitle: "Ver avaliações", reviewsCta: "Deixar avaliação", reviewsStarsLabel: "5 de 5 estrelas", chooseLanguage: "Escolher idioma", letsTalk: "Vamos conversar", openMenu: "Abrir menu", closeMenu: "Fechar menu", mobileReferences: "Feedbacks",
    heroKicker: "SITES • SISTEMAS • APLICAÇÕES", heroWord1: "DIGITAL", heroWord2: "PARA", heroWord3: "SER LEMBRADO.", heroIntro: "Crio sites, sistemas e aplicações à medida, sem complicações. Explica-me a sua ideia e trato de todo o processo até à entrega.", heroOnline: "Atendimento online para clientes no Brasil e em qualquer parte do mundo.", heroSignature: "NEXCODE SYSTEMS", heroBottom: "O seu serviço atrai e", heroBottomStrong: "o seu site fecha a venda.", ctaServices: "Ver serviços", ctaProjects: "Ver os meus projetos", ctaQuestions: "Dúvidas", ctaReferences: "Ver feedbacks", ctaIdea: "Contar-me a sua ideia",
    railPortfolio: "PORTFÓLIO", railWhat: "O QUE FAÇO", railProcess: "COMO FUNCIONA", railSelection: "SELEÇÃO", railFeedback: "TESTEMUNHO", railQuestions: "DÚVIDAS", railContact: "CONTACTO", railAbout: "SOBRE", presenceEyebrow: "PRESENÇA QUE FUNCIONA", introTitle: "Design e código para negócios que não querem passar despercebidos.", introStatement: "Cada projeto começa com um objetivo claro e termina numa experiência natural para quem utiliza — e impossível de ignorar para quem vê.", specialty1Title: "Sites e presença digital", specialty1Desc: "Para apresentar a sua marca, os seus serviços e os seus produtos de forma clara e profissional.", specialty1a: "Criação de Sites Portfólio", specialty1b: "Criação de E-Commerce", specialty1c: "Criação de Menu Digital", specialty1d: "Criação de lojas online", specialty1TermA: "Alojamento vitalício", specialty1TermB: "Pagamento único", specialty1TermC: "Sem mensalidades", specialty1TermD: "Pagamento após tudo finalizado", specialty2Title: "Automação e ligações", specialty2Desc: "Para aproximar clientes, reduzir tarefas repetitivas e ligar as ferramentas do seu negócio.", specialty2a: "Gestão de tráfego pago", specialty2b: "Automação (WhatsApp, Telegram)", specialty2c: "Integração de API", specialty2d: "Atendimento inteligente com IA", specialty3Title: "Gestão e sistemas", specialty3Desc: "Ferramentas para acompanhar números, organizar processos e tomar decisões com mais clareza.", specialty3a: "Painel de Gestão Financeira Empresarial", specialty3b: "Dashboard Administrativo e de Gestão", specialty3c: "Sistemas e aplicações à medida", specialty3d: "Criação de apps SaaS",
    processEyebrow: "SEM COMPLICAÇÕES", processTitle: "DA SUA IDEIA AO PROJETO PRONTO.", step1Title: "Conta a sua ideia", step1Desc: "Explica o que precisa, mesmo que ainda esteja no início.", step2Title: "Organizo o projeto", step2Desc: "Transformo a sua ideia num caminho claro para tirar tudo do papel.", step3Title: "Acompanha", step3Desc: "Acompanha cada etapa e participa nas decisões importantes.", step4Title: "Tudo pronto", step4Desc: "Recebe a solução a funcionar e pronta a utilizar.", selectionEyebrow: "PROJETOS SELECIONADOS", projectsTitle: "Veja projetos reais sem complicações.", projectsIntro: "Escolha um projeto, veja o resultado e abra o site quando quiser.", projectLive: "PROJETO ONLINE", viewProject: "Ver projeto", project1Category: "Site profissional", project1Desc: "Site simples para apresentar o salão, divulgar os serviços e facilitar o contacto com novas clientes.", project2Category: "Site personalizado", project2Desc: "Site claro e elegante para apresentar serviços, portfólio e caminhos simples para novas reservas.", project3Category: "Site de beleza e atendimento", project3Desc: "Experiência premium para apresentar serviços, reforçar a marca e facilitar o agendamento online.", realReference: "REFERÊNCIA REAL · MARA HAIR", feedbackTitle: "O que uma cliente disse depois de receber o projeto.", quote: "“Estou muito feliz com o seu trabalho”", maraCaption: "Mensagem recebida depois da entrega · Mara Hair", daniCaption: "Feedback visual do projeto · Dani Caye Beauty", cibellyCaption: "Feedback visual do projeto · Cibelly Studio", questionsEyebrow: "ANTES DE COMEÇAR", faqTitle: "Dúvidas comuns, respostas simples.", faq1q: "Preciso de perceber de tecnologia?", faq1a: "Não. Só precisa de explicar o que pretende; eu trato da parte técnica.", faq2q: "Preciso de ter textos e imagens prontos?", faq2a: "Não necessariamente. Podemos organizar o que já existe e definir juntos o que falta.", faq3q: "Como funciona o acompanhamento?", faq3a: "Acompanha cada etapa com explicações claras e aprova as decisões importantes.", faq4q: "Atende outros países?", faq4a: "Sim. O atendimento é online para clientes no Brasil e em qualquer parte do mundo.", faq5q: "Como funciona o orçamento?", faq5a: "Conta a sua ideia e preparo uma proposta clara e personalizada.", contactEyebrow: "SE A IDEIA IMPORTA, O ACABAMENTO TAMBÉM.", contactTitle: "Vamos criar algo que a sua marca vai querer assinar.", contactDesc: "Não precisa de chegar com tudo definido. Fale-me do seu negócio e ajudo a transformar a sua ideia numa solução profissional.", contactCta: "Explicar a minha ideia no WhatsApp", footerServices: "Sites · Sistemas · Aplicações", footerBuilt: "Construído com precisão.", brandAlt: "Símbolo geométrico da marca", avatarAlt: "Cabeça 3D estilizada do programador", contactAlt: "Escultura abstrata de anéis interligados", maraAlt: "Captura de uma conversa de WhatsApp com a cliente Mara Hair", daniAlt: "Captura de uma conversa de WhatsApp com a cliente Dani Caye Beauty", cibellyAlt: "Captura de mensagens de voz e feedback da cliente Cibelly",
  },
  en: {
    project4Category: "Beauty and training website",
    project4Desc: "Website for Bella Beauty Brazil in Brisbane, featuring services, courses and bookings.",
    project5Category: "Beauty clinic website",
    project5Desc: "Online preview of a digital experience for a beauty clinic, featuring treatments and contact options.",
    project6Category: "Integrative healthcare website",
    project6Desc: "ALL Integrative website featuring pharmaceutical care, services and patient support.",
    project7Category: "Beauty and wellness website",
    project7Desc: "Studio Mariane Brito website in Lisbon, with massages, treatments and booking information.",
    project8Category: "Tourism and booking platform",
    project8Desc: "InslandTour project featuring destinations, trips and transport in Morro de São Paulo and Boipeba.",
    project9Category: "Travel and experiences website",
    project9Desc: "Marian Travel Experience website showcasing travel services, experiences and ways to get in touch.",
    projectGroupBeauty: "Beauty, cosmetics and aesthetics",
    projectGroupTravel: "Travel and tourism",
    projectGroupHealth: "Health and wellness",
    projectGroupsNav: "Explore by category",
    project10Category: "Beauty services website",
    project10Desc: "Jarlene Chaves Beauty website presenting the brand, services and contact information.",
    project11Category: "Hair extensions website",
    project11Desc: "Hair Brazil Extensions website presenting the brand, services and contact information.",
    project12Category: "Spa and wellness website",
    project12Desc: "Le Jardin Spa website presenting manicures, pedicures, foot care, massages and relaxation experiences.",
    project13Category: "Nail salon and beauty website",
    project13Desc: "Josyenne Rodrigues Nails website in Jacksonville featuring nail extensions, manicures, pedicures and online bookings.",
    project14Category: "Aesthetics, health and wellness website",
    project14Desc: "Silvia Braga — Fênix Spa website showcasing facial and body treatments, wellness care and appointment information.",
    projectPreview: "ONLINE PREVIEW",
    projectCode: "GITHUB PROJECT",
    projectInDev: "IN DEVELOPMENT",
    viewDetails: "View details",
    closeDetails: "Close details",
    repoNoLink: "This project is documented on GitHub. No verified public demo is available yet.",

    navServices: "Services", navProjects: "Projects", navFeedback: "Feedback", navProcess: "How it works", navContact: "Contact", navAbout: "Behind Nexcode", aboutTitle: "Behind Nexcode", aboutGreeting: "Hi, I'm Jorge Henrique", aboutBody1: "Nexcode was born from my passion for technology and my desire to turn ideas into digital solutions that truly make a difference.", aboutBody2: "Behind every project there is a professional who believes technology must go beyond looks: it needs to solve problems, simplify processes and deliver results.", aboutBody3: "Every job is developed with attention to detail, dedication and commitment to what the client truly needs.", aboutSignatureRole: "Founder and developer of Nexcode Systems.", railReviews: "REVIEWS", reviewsEyebrow: "GOOGLE REVIEWS", reviewsTitle: "See reviews", reviewsCta: "Leave a review", reviewsStarsLabel: "5 out of 5 stars", chooseLanguage: "Choose language", letsTalk: "Let's talk", openMenu: "Open menu", closeMenu: "Close menu", mobileReferences: "Feedback", heroKicker: "WEBSITES • SYSTEMS • APPS", heroWord1: "DIGITAL", heroWord2: "TO BE", heroWord3: "REMEMBERED.", heroIntro: "I create custom websites, systems and apps without complications. You share your idea and I take care of the whole process until delivery.", heroOnline: "Online service for clients in Brazil and anywhere in the world.", heroSignature: "NEXCODE SYSTEMS", heroBottom: "Your service attracts and", heroBottomStrong: "your website closes the sale.", ctaServices: "View services", ctaProjects: "View my projects", ctaQuestions: "Questions", ctaReferences: "View feedback", ctaIdea: "Share my idea", railPortfolio: "PORTFOLIO", railWhat: "WHAT I DO", railProcess: "HOW IT WORKS", railSelection: "SELECTION", railFeedback: "TESTIMONIAL", railQuestions: "QUESTIONS", railContact: "CONTACT", railAbout: "ABOUT", presenceEyebrow: "PRESENCE THAT WORKS", introTitle: "Design and code for businesses that refuse to go unnoticed.", introStatement: "Every project starts with a clear goal and ends in an experience that feels natural to use — and impossible to ignore.", specialty1Title: "Websites and digital presence", specialty1Desc: "To present your brand, services and products clearly and professionally.", specialty1a: "Portfolio Website Creation", specialty1b: "E-Commerce Creation", specialty1c: "Digital Menu Creation", specialty1d: "Online store development", specialty1TermA: "Lifetime hosting", specialty1TermB: "One-time payment", specialty1TermC: "No monthly fees", specialty1TermD: "Payment only after everything is finished", specialty2Title: "Automation and connections", specialty2Desc: "To get closer to customers, reduce repetitive tasks and connect your business tools.", specialty2a: "Paid advertising management", specialty2b: "Automation (WhatsApp, Telegram)", specialty2c: "API integration", specialty2d: "AI-powered customer service", specialty3Title: "Management and systems", specialty3Desc: "Tools to track numbers, organize processes and make clearer decisions.", specialty3a: "Business Financial Management Panel", specialty3b: "Administrative and Management Dashboard", specialty3c: "Custom systems and apps", specialty3d: "SaaS app development", processEyebrow: "NO COMPLICATIONS", processTitle: "FROM YOUR IDEA TO A READY PROJECT.", step1Title: "You share your idea", step1Desc: "Explain what you need, even if you are just getting started.", step2Title: "I organize the project", step2Desc: "I turn your idea into a clear path to bring it to life.", step3Title: "You follow along", step3Desc: "You follow each stage and take part in the important decisions.", step4Title: "Everything ready", step4Desc: "You receive a working solution ready to use.", selectionEyebrow: "SELECTED PROJECTS", projectsTitle: "See real projects without the hassle.", projectsIntro: "Choose a project, see the result and open the website whenever you want.", projectLive: "LIVE PROJECT", viewProject: "View project", project1Category: "Professional website", project1Desc: "A simple website to present the salon, promote its services and make it easier for new clients to get in touch.", project2Category: "Custom website", project2Desc: "A clear, elegant website to present services, portfolio and simple paths to new bookings.", project3Category: "Beauty and booking website", project3Desc: "A premium experience to present services, strengthen the brand and make online booking easier.", realReference: "REAL TESTIMONIAL · MARA HAIR", feedbackTitle: "What a client said after receiving the project.", quote: "“I am very happy with your work”", maraCaption: "Message received after delivery · Mara Hair", daniCaption: "Project feedback · Dani Caye Beauty", cibellyCaption: "Project feedback · Cibelly Studio", questionsEyebrow: "BEFORE WE START", faqTitle: "Common questions, simple answers.", faq1q: "Do I need to understand technology?", faq1a: "No. You only need to explain what you want; I take care of the technical side.", faq2q: "Do I need to have text and images ready?", faq2a: "Not necessarily. We can organize what already exists and define what is still missing together.", faq3q: "How does the follow-up work?", faq3a: "You follow every stage with clear explanations and approve the important decisions.", faq4q: "Do you serve other countries?", faq4a: "Yes. I work online with clients in Brazil and anywhere in the world.", faq5q: "How does the quote work?", faq5a: "You share your idea and I prepare a clear, personalized proposal.", contactEyebrow: "WHEN THE IDEA MATTERS, SO DOES THE FINISH.", contactTitle: "Let's create something your brand will be proud to sign.", contactDesc: "You do not need to arrive with everything defined. Tell me about your business and I will help turn your idea into a professional solution.", contactCta: "Explain my idea on WhatsApp", footerServices: "Websites · Systems · Apps", footerBuilt: "Built with precision.", brandAlt: "Geometric brand symbol", avatarAlt: "Stylized 3D developer head", contactAlt: "Abstract sculpture of interlocking rings", maraAlt: "WhatsApp conversation screenshot with Mara Hair", daniAlt: "WhatsApp conversation screenshot with Dani Caye Beauty", cibellyAlt: "Voice messages and feedback screenshot from Cibelly",
  },
  es: {
    project4Category: "Sitio web de belleza y formación",
    project4Desc: "Sitio web de Bella Beauty Brazil en Brisbane, con servicios, cursos y reservas.",
    project5Category: "Sitio web para clínica estética",
    project5Desc: "Vista previa de una experiencia digital para presentar los tratamientos y facilitar el contacto con la clínica.",
    project6Category: "Sitio web de salud integrativa",
    project6Desc: "Sitio web de ALL Integrative para el acompañamiento farmacéutico, los servicios y la atención a pacientes.",
    project7Category: "Sitio web de belleza y bienestar",
    project7Desc: "Sitio web de Studio Mariane Brito, en Lisboa, con masajes, tratamientos e información para reservas.",
    project8Category: "Plataforma de turismo y reservas",
    project8Desc: "Proyecto InslandTour con destinos, excursiones y transporte en Morro de São Paulo y Boipeba.",
    project9Category: "Sitio web de viajes y experiencias",
    project9Desc: "Sitio web de Marian Travel Experience para presentar viajes, experiencias y formas de contacto.",
    projectGroupBeauty: "Belleza, cosmética y estética",
    projectGroupTravel: "Viajes y turismo",
    projectGroupHealth: "Salud y bienestar",
    projectGroupsNav: "Explorar por categoría",
    project10Category: "Sitio web de servicios de belleza",
    project10Desc: "Sitio web de Jarlene Chaves Beauty para presentar la marca, los servicios y la información de contacto.",
    project11Category: "Sitio web de extensiones de cabello",
    project11Desc: "Sitio web de Hair Brazil Extensions para presentar la marca, los servicios y las formas de contacto.",
    project12Category: "Sitio web de spa y bienestar",
    project12Desc: "Sitio web de Le Jardin Spa para presentar manicura, pedicura, podología, masajes y experiencias de relajación.",
    project13Category: "Sitio web de manicura, pedicura y uñas",
    project13Desc: "Sitio web de Josyenne Rodrigues Nails en Jacksonville, con extensiones de uñas, manicura, pedicura y reservas online.",
    project14Category: "Sitio web de estética, salud y bienestar",
    project14Desc: "Sitio web de Silvia Braga — Fênix Spa, con tratamientos faciales y corporales, cuidados de bienestar e información para reservar.",
    projectPreview: "VISTA PREVIA EN LÍNEA",
    projectCode: "PROYECTO EN GITHUB",
    projectInDev: "EN DESARROLLO",
    viewDetails: "Ver detalles",
    closeDetails: "Cerrar detalles",
    repoNoLink: "Este proyecto está documentado en GitHub. Todavía no hay una demostración pública confirmada.",

    navServices: "Servicios", navProjects: "Proyectos", navFeedback: "Opiniones", navProcess: "Cómo funciona", navContact: "Contacto", navAbout: "Detrás de Nexcode", aboutTitle: "Detrás de Nexcode", aboutGreeting: "Hola, me llamo Jorge Henrique", aboutBody1: "Nexcode nació de mi pasión por la tecnología y de las ganas de transformar ideas en soluciones digitales que realmente marquen la diferencia.", aboutBody2: "Detrás de cada proyecto hay un profesional que cree que la tecnología debe ir más allá de lo visual: tiene que resolver problemas, facilitar procesos y generar resultados.", aboutBody3: "Cada trabajo se desarrolla con atención a los detalles, dedicación y compromiso con lo que el cliente realmente necesita.", aboutSignatureRole: "Fundador y desarrollador de Nexcode Systems.", railReviews: "OPINIONES", reviewsEyebrow: "OPINIONES EN GOOGLE", reviewsTitle: "Ver opiniones", reviewsCta: "Dejar una opinión", reviewsStarsLabel: "5 de 5 estrellas", chooseLanguage: "Elegir idioma", letsTalk: "Hablemos", openMenu: "Abrir menú", closeMenu: "Cerrar menú", mobileReferences: "Opiniones",
    heroKicker: "SITIOS WEB • SISTEMAS • APLICACIONES", heroWord1: "DIGITAL", heroWord2: "PARA", heroWord3: "SER RECORDADO.", heroIntro: "Creo sitios web, sistemas y aplicaciones a medida, sin complicaciones. Me cuentas tu idea y me encargo de todo el proceso hasta la entrega.", heroOnline: "Atención online para clientes en Brasil y en cualquier parte del mundo.", heroSignature: "NEXCODE SYSTEMS", heroBottom: "Tu servicio atrae y", heroBottomStrong: "tu sitio web cierra la venta.", ctaServices: "Ver servicios", ctaProjects: "Ver mis proyectos", ctaQuestions: "Dudas", ctaReferences: "Ver opiniones", ctaIdea: "Contar mi idea",
    railPortfolio: "PORTAFOLIO", railWhat: "QUÉ HAGO", railProcess: "CÓMO FUNCIONA", railSelection: "SELECCIÓN", railFeedback: "TESTIMONIO", railQuestions: "PREGUNTAS", railContact: "CONTACTO", railAbout: "SOBRE",
    presenceEyebrow: "PRESENCIA QUE FUNCIONA", introTitle: "Diseño y código para negocios que no quieren pasar desapercibidos.", introStatement: "Cada proyecto comienza con un objetivo claro y termina en una experiencia natural para quien la usa e imposible de ignorar para quien la ve.",
    specialty1Title: "Sitios web y presencia digital", specialty1Desc: "Para presentar tu marca, tus servicios y tus productos de forma clara y profesional.", specialty1a: "Creación de sitios web tipo portafolio", specialty1b: "Creación de comercio electrónico", specialty1c: "Creación de menús digitales", specialty1d: "Creación de tiendas online", specialty1TermA: "Alojamiento de por vida", specialty1TermB: "Pago único", specialty1TermC: "Sin mensualidades", specialty1TermD: "Pago solo después de todo terminado",
    specialty2Title: "Automatización y conexiones", specialty2Desc: "Para acercarte a tus clientes, reducir tareas repetitivas y conectar las herramientas de tu negocio.", specialty2a: "Gestión de publicidad digital", specialty2b: "Automatización (WhatsApp, Telegram)", specialty2c: "Integración de API", specialty2d: "Atención inteligente con IA",
    specialty3Title: "Gestión y sistemas", specialty3Desc: "Herramientas para seguir los números, organizar procesos y tomar decisiones con mayor claridad.", specialty3a: "Panel de gestión financiera empresarial", specialty3b: "Panel administrativo y de gestión", specialty3c: "Sistemas y aplicaciones a medida", specialty3d: "Creación de apps SaaS",
    processEyebrow: "SIN COMPLICACIONES", processTitle: "DE TU IDEA AL PROYECTO LISTO.", step1Title: "Me cuentas tu idea", step1Desc: "Me explicas qué necesitas, aunque todavía estés dando los primeros pasos.", step2Title: "Organizo el proyecto", step2Desc: "Transformo tu idea en un plan claro para hacerla realidad.", step3Title: "Sigues el proceso", step3Desc: "Acompañas cada etapa y participas en las decisiones importantes.", step4Title: "Todo listo", step4Desc: "Recibes una solución funcional y lista para usar.",
    selectionEyebrow: "PROYECTOS SELECCIONADOS", projectsTitle: "Descubre proyectos reales sin complicaciones.", projectsIntro: "Elige un proyecto, conoce el resultado y visita el sitio cuando quieras.", projectLive: "PROYECTO EN LÍNEA", viewProject: "Ver proyecto",
    project1Category: "Sitio web profesional", project1Desc: "Un sitio sencillo para presentar el salón, promocionar sus servicios y facilitar el contacto con nuevas clientas.", project2Category: "Sitio web personalizado", project2Desc: "Un sitio claro y elegante para presentar servicios, portafolio y facilitar nuevas reservas.", project3Category: "Sitio web de belleza y reservas", project3Desc: "Una experiencia premium para presentar servicios, fortalecer la marca y facilitar las reservas online.",
    realReference: "TESTIMONIO REAL · MARA HAIR", feedbackTitle: "Lo que dijo una clienta después de recibir su proyecto.", quote: "«Estoy muy feliz con tu trabajo»", maraCaption: "Mensaje recibido después de la entrega · Mara Hair", daniCaption: "Opinión sobre el proyecto · Dani Caye Beauty", cibellyCaption: "Opinión sobre el proyecto · Cibelly Studio",
    questionsEyebrow: "ANTES DE EMPEZAR", faqTitle: "Preguntas frecuentes, respuestas sencillas.", faq1q: "¿Necesito saber de tecnología?", faq1a: "No. Solo tienes que explicar lo que quieres; yo me encargo de la parte técnica.", faq2q: "¿Necesito tener los textos y las imágenes preparados?", faq2a: "No necesariamente. Podemos organizar lo que ya tienes y definir juntos lo que todavía falta.", faq3q: "¿Cómo funciona el seguimiento?", faq3a: "Acompañas cada etapa con explicaciones claras y apruebas las decisiones importantes.", faq4q: "¿Trabajas con otros países?", faq4a: "Sí. Trabajo online con clientes de Brasil y de cualquier parte del mundo.", faq5q: "¿Cómo funciona el presupuesto?", faq5a: "Me cuentas tu idea y preparo una propuesta clara y personalizada.",
    contactEyebrow: "SI LA IDEA IMPORTA, EL ACABADO TAMBIÉN.", contactTitle: "Creemos algo que tu marca quiera llevar con orgullo.", contactDesc: "No necesitas tenerlo todo definido. Cuéntame sobre tu negocio y te ayudaré a transformar tu idea en una solución profesional.", contactCta: "Explicar mi idea por WhatsApp", footerServices: "Sitios web · Sistemas · Aplicaciones", footerBuilt: "Creado con precisión.", brandAlt: "Símbolo geométrico de la marca", avatarAlt: "Cabeza 3D estilizada del desarrollador", contactAlt: "Escultura abstracta de anillos entrelazados", maraAlt: "Captura de una conversación de WhatsApp con la clienta Mara Hair", daniAlt: "Captura de una conversación de WhatsApp con la clienta Dani Caye Beauty, con el enlace del proyecto y mensajes de opinión", cibellyAlt: "Captura de mensajes de voz y comentarios de la clienta Cibelly sobre el proyecto entregado",
  },
  fr: {
    project4Category: "Site beauté et formation",
    project4Desc: "Site Bella Beauty Brazil à Brisbane avec prestations, formations et réservations.",
    project5Category: "Site de clinique esthétique",
    project5Desc: "Aperçu d'une expérience numérique présentant les soins et les moyens de contact.",
    project6Category: "Site de santé intégrative",
    project6Desc: "Site ALL Integrative consacré au suivi pharmaceutique, aux services et à l'accompagnement.",
    project7Category: "Site beauté et bien-être",
    project7Desc: "Site du Studio Mariane Brito à Lisbonne, avec massages, soins et réservations.",
    project8Category: "Plateforme de tourisme et réservations",
    project8Desc: "Projet InslandTour de destinations et excursions à Morro de São Paulo et Boipeba.",
    project9Category: "Site de voyages et expériences",
    project9Desc: "Site de Marian Travel Experience présentant des voyages, des expériences et les moyens de contact.",
    projectGroupBeauty: "Beauté, cosmétiques et esthétique",
    projectGroupTravel: "Voyages et tourisme",
    projectGroupHealth: "Santé et bien-être",
    projectGroupsNav: "Explorer par catégorie",
    project10Category: "Site de beauté",
    project10Desc: "Site de Jarlene Chaves Beauty présentant la marque, les prestations et les contacts.",
    project11Category: "Site d'extensions capillaires",
    project11Desc: "Site de Hair Brazil Extensions présentant la marque, les prestations et les contacts.",
    project12Category: "Site de spa et bien-être",
    project12Desc: "Site de Le Jardin Spa présentant manucure, pédicure, podologie, massages et moments de détente.",
    project13Category: "Site de manucure et onglerie",
    project13Desc: "Site de Josyenne Rodrigues Nails à Jacksonville présentant extensions d'ongles, manucure, pédicure et réservations en ligne.",
    project14Category: "Site d'esthétique, santé et bien-être",
    project14Desc: "Site de Silvia Braga — Fênix Spa présentant des soins du visage et du corps, le bien-être et les informations de réservation.",
    projectPreview: "APERÇU EN LIGNE",
    projectCode: "PROJET SUR GITHUB",
    projectInDev: "EN DÉVELOPPEMENT",
    viewDetails: "Voir les détails",
    closeDetails: "Fermer",
    repoNoLink: "Projet documenté sur GitHub. Aucune démonstration publique vérifiée n'est encore disponible.",

    navServices: "Services", navProjects: "Projets", navFeedback: "Avis clients", navProcess: "Comment ça marche", navContact: "Contact", navAbout: "Derrière Nexcode", aboutTitle: "Derrière Nexcode", aboutGreeting: "Bonjour, je m'appelle Jorge Henrique", aboutBody1: "Nexcode est née de ma passion pour la technologie et de ma volonté de transformer des idées en solutions numériques qui font vraiment la différence.", aboutBody2: "Derrière chaque projet, il y a un professionnel qui croit que la technologie doit aller au-delà du visuel : elle doit résoudre des problèmes, simplifier les processus et produire des résultats.", aboutBody3: "Chaque travail est réalisé avec le souci du détail, du dévouement et un engagement envers ce dont le client a vraiment besoin.", aboutSignatureRole: "Fondateur et développeur de Nexcode Systems.", railReviews: "AVIS", reviewsEyebrow: "AVIS GOOGLE", reviewsTitle: "Voir les avis", reviewsCta: "Laisser un avis", reviewsStarsLabel: "5 étoiles sur 5", chooseLanguage: "Choisir la langue", letsTalk: "Parlons-en", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu", mobileReferences: "Avis clients", heroKicker: "SITES • SYSTÈMES • APPLICATIONS", heroWord1: "DIGITAL", heroWord2: "À", heroWord3: "RETENIR.", heroIntro: "Je crée des sites, des systèmes et des applications sur mesure, sans complication. Vous expliquez votre idée et je m'occupe de tout jusqu'à la livraison.", heroOnline: "Service en ligne pour les clients au Brésil et partout dans le monde.", heroSignature: "NEXCODE SYSTEMS", heroBottom: "Votre service attire et", heroBottomStrong: "votre site conclut la vente.", ctaServices: "Voir les services", ctaProjects: "Voir mes projets", ctaQuestions: "Questions", ctaReferences: "Voir les avis", ctaIdea: "Partager mon idée", railPortfolio: "PORTFOLIO", railWhat: "CE QUE JE FAIS", railProcess: "COMMENT ÇA MARCHE", railSelection: "SÉLECTION", railFeedback: "TÉMOIGNAGE", railQuestions: "QUESTIONS", railContact: "CONTACT", railAbout: "À PROPOS", presenceEyebrow: "UNE PRÉSENCE QUI FONCTIONNE", introTitle: "Design et code pour les entreprises qui refusent de passer inaperçues.", introStatement: "Chaque projet commence par un objectif clair et se termine par une expérience naturelle à utiliser — et impossible à ignorer.", specialty1Title: "Sites et présence numérique", specialty1Desc: "Pour présenter votre marque, vos services et vos produits de façon claire et professionnelle.", specialty1a: "Création de site portfolio", specialty1b: "Création d'e-commerce", specialty1c: "Création de menu digital", specialty1d: "Création de boutiques en ligne", specialty1TermA: "Hébergement à vie", specialty1TermB: "Paiement unique", specialty1TermC: "Sans mensualités", specialty1TermD: "Paiement seulement après tout terminé", specialty2Title: "Automatisation et connexions", specialty2Desc: "Pour rapprocher les clients, réduire les tâches répétitives et connecter vos outils.", specialty2a: "Gestion de publicité payante", specialty2b: "Automatisation (WhatsApp, Telegram)", specialty2c: "Intégration API", specialty2d: "Service client intelligent avec IA", specialty3Title: "Gestion et systèmes", specialty3Desc: "Des outils pour suivre les chiffres, organiser les processus et décider plus clairement.", specialty3a: "Panneau de gestion financière", specialty3b: "Tableau de bord administratif et de gestion", specialty3c: "Systèmes et applications sur mesure", specialty3d: "Création d'applications SaaS", processEyebrow: "SANS COMPLICATION", processTitle: "DE VOTRE IDÉE AU PROJET PRÊT.", step1Title: "Vous expliquez votre idée", step1Desc: "Dites ce dont vous avez besoin, même si vous débutez.", step2Title: "J'organise le projet", step2Desc: "Je transforme votre idée en un chemin clair pour la réaliser.", step3Title: "Vous suivez l'avancement", step3Desc: "Vous suivez chaque étape et participez aux décisions importantes.", step4Title: "Tout est prêt", step4Desc: "Vous recevez une solution fonctionnelle, prête à l'emploi.", selectionEyebrow: "PROJETS SÉLECTIONNÉS", projectsTitle: "Découvrez de vrais projets, simplement.", projectsIntro: "Choisissez un projet, voyez le résultat et ouvrez le site quand vous le souhaitez.", projectLive: "PROJET EN LIGNE", viewProject: "Voir le projet", project1Category: "Site professionnel", project1Desc: "Un site simple pour présenter le salon, ses services et faciliter le contact avec de nouvelles clientes.", project2Category: "Site personnalisé", project2Desc: "Un site clair et élégant pour présenter les services, le portfolio et faciliter les réservations.", project3Category: "Site beauté et réservation", project3Desc: "Une expérience premium pour présenter les services, renforcer la marque et faciliter les rendez-vous en ligne.", realReference: "TÉMOIGNAGE RÉEL · MARA HAIR", feedbackTitle: "Ce qu'une cliente a dit après avoir reçu le projet.", quote: "« Je suis très heureuse de votre travail »", maraCaption: "Message reçu après la livraison · Mara Hair", daniCaption: "Retour sur le projet · Dani Caye Beauty", cibellyCaption: "Retour sur le projet · Cibelly Studio", questionsEyebrow: "AVANT DE COMMENCER", faqTitle: "Questions fréquentes, réponses simples.", faq1q: "Dois-je comprendre la technologie ?", faq1a: "Non. Il suffit d'expliquer ce que vous souhaitez ; je m'occupe de la partie technique.", faq2q: "Dois-je avoir les textes et les images prêts ?", faq2a: "Pas forcément. Nous pouvons organiser ce qui existe déjà et définir ensemble ce qui manque.", faq3q: "Comment se passe le suivi ?", faq3a: "Vous suivez chaque étape avec des explications claires et validez les décisions importantes.", faq4q: "Travaillez-vous avec d'autres pays ?", faq4a: "Oui. Je travaille en ligne avec des clients au Brésil et partout dans le monde.", faq5q: "Comment fonctionne le devis ?", faq5a: "Vous partagez votre idée et je prépare une proposition claire et personnalisée.", contactEyebrow: "QUAND L'IDÉE COMPTE, LA FINITION AUSSI.", contactTitle: "Créons quelque chose que votre marque sera fière de signer.", contactDesc: "Vous n'avez pas besoin d'arriver avec tout défini. Parlez-moi de votre activité et je vous aide à transformer votre idée en solution professionnelle.", contactCta: "Expliquer mon idée sur WhatsApp", footerServices: "Sites · Systèmes · Applications", footerBuilt: "Construit avec précision.", brandAlt: "Symbole géométrique de la marque", avatarAlt: "Tête 3D stylisée du développeur", contactAlt: "Sculpture abstraite d'anneaux entrelacés", maraAlt: "Capture d'une conversation WhatsApp avec Mara Hair", daniAlt: "Capture d'une conversation WhatsApp avec Dani Caye Beauty", cibellyAlt: "Capture de messages vocaux et de retours de Cibelly",
  },
  de: {
    project4Category: "Beauty- und Schulungswebsite",
    project4Desc: "Website für Bella Beauty Brazil in Brisbane mit Behandlungen, Kursen und Buchungen.",
    project5Category: "Website für Ästhetikklinik",
    project5Desc: "Online-Vorschau mit Leistungen der Klinik und Kontaktmöglichkeiten.",
    project6Category: "Website für integrative Gesundheit",
    project6Desc: "ALL Integrative Website für pharmazeutische Begleitung, Leistungen und Betreuung.",
    project7Category: "Beauty- und Wellnesswebsite",
    project7Desc: "Website des Studio Mariane Brito in Lissabon mit Massagen, Behandlungen und Buchungsinfos.",
    project8Category: "Tourismus- und Buchungsplattform",
    project8Desc: "InslandTour Projekt mit Ausflügen, Transport und Reisezielen rund um Morro de São Paulo und Boipeba.",
    project9Category: "Website für Reisen und Erlebnisse",
    project9Desc: "Website von Marian Travel Experience mit Reisen, Erlebnissen und Kontaktmöglichkeiten.",
    projectGroupBeauty: "Beauty, Kosmetik und Ästhetik",
    projectGroupTravel: "Reisen und Tourismus",
    projectGroupHealth: "Gesundheit und Wohlbefinden",
    projectGroupsNav: "Nach Kategorie entdecken",
    project10Category: "Website für Beauty-Dienstleistungen",
    project10Desc: "Website von Jarlene Chaves Beauty mit Marke, Leistungen und Kontaktmöglichkeiten.",
    project11Category: "Website für Haarverlängerungen",
    project11Desc: "Website von Hair Brazil Extensions mit Marke, Leistungen und Kontaktmöglichkeiten.",
    project12Category: "Website für Spa und Wellness",
    project12Desc: "Website von Le Jardin Spa mit Maniküre, Pediküre, Podologie, Massagen und Entspannungsangeboten.",
    project13Category: "Website für Nageldesign und Schönheit",
    project13Desc: "Website von Josyenne Rodrigues Nails in Jacksonville mit Nagelverlängerungen, Maniküre, Pediküre und Online-Terminbuchung.",
    project14Category: "Website für Ästhetik, Gesundheit und Wellness",
    project14Desc: "Website von Silvia Braga — Fênix Spa mit Gesichts- und Körperbehandlungen, Wellness-Angeboten und Informationen zur Terminbuchung.",
    projectPreview: "ONLINE-VORSCHAU",
    projectCode: "GITHUB-PROJEKT",
    projectInDev: "IN ENTWICKLUNG",
    viewDetails: "Details ansehen",
    closeDetails: "Schließen",
    repoNoLink: "Dieses Projekt ist auf GitHub dokumentiert. Es gibt noch keine bestätigte öffentliche Demo.",

    navServices: "Leistungen", navProjects: "Projekte", navFeedback: "Feedback", navProcess: "So funktioniert es", navContact: "Kontakt", navAbout: "Hinter Nexcode", aboutTitle: "Hinter Nexcode", aboutGreeting: "Hallo, ich heiße Jorge Henrique", aboutBody1: "Nexcode entstand aus meiner Leidenschaft für Technologie und dem Wunsch, Ideen in digitale Lösungen zu verwandeln, die wirklich einen Unterschied machen.", aboutBody2: "Hinter jedem Projekt steht ein Profi, der glaubt, dass Technologie über das Visuelle hinausgehen muss: Sie soll Probleme lösen, Prozesse vereinfachen und Ergebnisse liefern.", aboutBody3: "Jede Arbeit wird mit Liebe zum Detail, Hingabe und Engagement für das entwickelt, was der Kunde wirklich braucht.", aboutSignatureRole: "Gründer und Entwickler von Nexcode Systems.", railReviews: "BEWERTUNGEN", reviewsEyebrow: "GOOGLE-BEWERTUNGEN", reviewsTitle: "Bewertungen ansehen", reviewsCta: "Bewertung schreiben", reviewsStarsLabel: "5 von 5 Sternen", chooseLanguage: "Sprache wählen", letsTalk: "Lass uns sprechen", openMenu: "Menü öffnen", closeMenu: "Menü schließen", mobileReferences: "Feedback", heroKicker: "WEBSITES • SYSTEME • APPS", heroWord1: "DIGITAL", heroWord2: "ZUM", heroWord3: "MERKEN.", heroIntro: "Ich entwickle maßgeschneiderte Websites, Systeme und Apps ohne komplizierte Abläufe. Sie erklären Ihre Idee und ich kümmere mich um den gesamten Prozess bis zur Übergabe.", heroOnline: "Online-Betreuung für Kunden in Brasilien und überall auf der Welt.", heroSignature: "NEXCODE SYSTEMS", heroBottom: "Ihre Dienstleistung zieht Kunden an und", heroBottomStrong: "Ihre Website schließt den Verkauf ab.", ctaServices: "Leistungen ansehen", ctaProjects: "Meine Projekte", ctaQuestions: "Fragen", ctaReferences: "Feedback ansehen", ctaIdea: "Meine Idee teilen", railPortfolio: "PORTFOLIO", railWhat: "MEIN ANGEBOT", railProcess: "SO FUNKTIONIERT ES", railSelection: "AUSWAHL", railFeedback: "KUNDENSTIMME", railQuestions: "FRAGEN", railContact: "KONTAKT", railAbout: "ÜBER MICH", presenceEyebrow: "PRÄSENZ, DIE FUNKTIONIERT", introTitle: "Design und Code für Unternehmen, die nicht übersehen werden wollen.", introStatement: "Jedes Projekt beginnt mit einem klaren Ziel und endet mit einer Erfahrung, die sich natürlich anfühlt — und im Gedächtnis bleibt.", specialty1Title: "Websites und digitale Präsenz", specialty1Desc: "Um Marke, Leistungen und Produkte klar und professionell zu präsentieren.", specialty1a: "Portfolio-Website", specialty1b: "E-Commerce-Erstellung", specialty1c: "Digitale Speisekarte", specialty1d: "Onlineshops erstellen", specialty1TermA: "Lebenslanges Hosting", specialty1TermB: "Einmalzahlung", specialty1TermC: "Keine Monatsgebühren", specialty1TermD: "Zahlung erst nach Fertigstellung", specialty2Title: "Automatisierung und Verbindungen", specialty2Desc: "Um Kunden näher zu sein, wiederkehrende Aufgaben zu reduzieren und Tools zu verbinden.", specialty2a: "Bezahlte Werbung verwalten", specialty2b: "Automatisierung (WhatsApp, Telegram)", specialty2c: "API-Integration", specialty2d: "Intelligenter KI-Kundenservice", specialty3Title: "Management und Systeme", specialty3Desc: "Werkzeuge für Zahlen, Prozesse und klarere Entscheidungen.", specialty3a: "Finanzmanagement-Panel", specialty3b: "Administratives und Management-Dashboard", specialty3c: "Individuelle Systeme und Apps", specialty3d: "SaaS-App-Entwicklung", processEyebrow: "OHNE KOMPLIKATIONEN", processTitle: "VON IHRER IDEE ZUM FERTIGEN PROJEKT.", step1Title: "Sie erzählen Ihre Idee", step1Desc: "Erklären Sie, was Sie brauchen, auch wenn Sie gerade erst anfangen.", step2Title: "Ich organisiere das Projekt", step2Desc: "Ich mache aus Ihrer Idee einen klaren Weg zur Umsetzung.", step3Title: "Sie verfolgen den Prozess", step3Desc: "Sie verfolgen jede Phase und entscheiden bei wichtigen Punkten mit.", step4Title: "Alles fertig", step4Desc: "Sie erhalten eine funktionierende, einsatzbereite Lösung.", selectionEyebrow: "AUSGEWÄHLTE PROJEKTE", projectsTitle: "Echte Projekte, einfach erklärt.", projectsIntro: "Wählen Sie ein Projekt, sehen Sie das Ergebnis und öffnen Sie die Website jederzeit.", projectLive: "LIVE-PROJEKT", viewProject: "Projekt ansehen", project1Category: "Professionelle Website", project1Desc: "Eine einfache Website, die den Salon präsentiert, Leistungen zeigt und den Kontakt erleichtert.", project2Category: "Individuelle Website", project2Desc: "Eine klare, elegante Website für Leistungen, Portfolio und einfache Buchungen.", project3Category: "Beauty- und Buchungswebsite", project3Desc: "Eine hochwertige Erfahrung für Leistungen, Marke und einfachere Online-Termine.", realReference: "ECHTE KUNDENSTIMME · MARA HAIR", feedbackTitle: "Was eine Kundin nach dem Projekt gesagt hat.", quote: "„Ich bin sehr glücklich mit Ihrer Arbeit“", maraCaption: "Nach der Übergabe erhaltene Nachricht · Mara Hair", daniCaption: "Feedback zum Projekt · Dani Caye Beauty", cibellyCaption: "Feedback zum Projekt · Cibelly Studio", questionsEyebrow: "VOR DEM START", faqTitle: "Häufige Fragen, einfache Antworten.", faq1q: "Muss ich Technik verstehen?", faq1a: "Nein. Sie erklären nur, was Sie möchten; ich kümmere mich um die Technik.", faq2q: "Muss ich Texte und Bilder fertig haben?", faq2a: "Nicht unbedingt. Wir ordnen das Vorhandene und legen gemeinsam fest, was noch fehlt.", faq3q: "Wie funktioniert die Begleitung?", faq3a: "Sie verfolgen jede Phase mit klaren Erklärungen und bestätigen wichtige Entscheidungen.", faq4q: "Arbeiten Sie mit anderen Ländern?", faq4a: "Ja. Ich arbeite online mit Kunden in Brasilien und überall auf der Welt.", faq5q: "Wie funktioniert das Angebot?", faq5a: "Sie erzählen Ihre Idee und ich erstelle ein klares, individuelles Angebot.", contactEyebrow: "WENN DIE IDEE ZÄHLT, ZÄHLT AUCH DIE AUSFÜHRUNG.", contactTitle: "Lassen Sie uns etwas schaffen, das Ihre Marke gerne unterschreibt.", contactDesc: "Sie müssen nicht mit allem fertig sein. Erzählen Sie mir von Ihrem Unternehmen und ich helfe, Ihre Idee in eine professionelle Lösung zu verwandeln.", contactCta: "Meine Idee über WhatsApp erklären", footerServices: "Websites · Systeme · Apps", footerBuilt: "Mit Präzision gebaut.", brandAlt: "Geometrisches Markensymbol", avatarAlt: "Stilisierter 3D-Kopf des Entwicklers", contactAlt: "Abstrakte Skulptur ineinandergreifender Ringe", maraAlt: "Screenshot eines WhatsApp-Gesprächs mit Mara Hair", daniAlt: "Screenshot eines WhatsApp-Gesprächs mit Dani Caye Beauty", cibellyAlt: "Screenshot von Sprachnachrichten und Feedback von Cibelly",
  },
};

const WHATSAPP_MESSAGES: Record<LanguageCode, string> = {
  "pt-BR": "🇧🇷 Olá! Gostaria de saber mais sobre seus serviços de criação de sites, sistemas e aplicativos. Podemos conversar?\n\n🇺🇸 Hello! I'd like to know more about your website, system, and app development services. Can we talk?",
  "pt-PT": "🇧🇷 Olá! Gostaria de saber mais sobre seus serviços de criação de sites, sistemas e aplicativos. Podemos conversar?\n\n🇺🇸 Hello! I'd like to know more about your website, system, and app development services. Can we talk?",
  en: "🇧🇷 Olá! Gostaria de saber mais sobre seus serviços de criação de sites, sistemas e aplicativos. Podemos conversar?\n\n🇺🇸 Hello! I'd like to know more about your website, system, and app development services. Can we talk?",
  es: "🇪🇸 ¡Hola! Me gustaría saber más sobre sus servicios de creación de sitios web, sistemas y aplicaciones. ¿Podemos conversar?",
  fr: "🇧🇷 Olá! Gostaria de saber mais sobre seus serviços de criação de sites, sistemas e aplicativos. Podemos conversar?\n\n🇺🇸 Hello! I'd like to know more about your website, system, and app development services. Can we talk?",
  de: "🇧🇷 Olá! Gostaria de saber mais sobre seus serviços de criação de sites, sistemas e aplicativos. Podemos conversar?\n\n🇺🇸 Hello! I'd like to know more about your website, system, and app development services. Can we talk?",
};

// Projetos verificáveis: as versões sem URL pública confirmada abrem detalhes locais.
const INSTAGRAM_URL = "https://www.instagram.com/nexcode_systems/";

const projectData = [
  { number: "01", title: "Shine Brazilian Salon", group: "beauty", categoryKey: "project1Category", descriptionKey: "project1Desc", image: "/assets/shine-editorial-material.png", url: "https://www.shinebraziliansalon.com.au", palette: "sand", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-shine-brazilian-salon.jpg" },
  { number: "02", title: "Dani Caye Beauty", group: "beauty", categoryKey: "project2Category", descriptionKey: "project2Desc", image: "/assets/dani-editorial-material.png", url: "https://www.danicayebeauty.com/", palette: "rose", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-dani-caye-beauty.png" },
  { number: "03", title: "Cibelly Studio", group: "beauty", categoryKey: "project3Category", descriptionKey: "project3Desc", image: "/assets/cibelly-cover-hero.webp", url: "https://cibellystudi-dxsgadjg.manus.space", palette: "clay", statusKey: "projectLive", coverMode: "remote" },
  { number: "04", title: "Bella Beauty Brazil", group: "beauty", categoryKey: "project4Category", descriptionKey: "project4Desc", image: "/assets/project-bella-beauty-brazil.svg", url: "https://bella-beauty-brazil.vercel.app/", palette: "bella", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-bella-beauty-brazil.png" },
  { number: "05", title: "Magic Hands Clinic", group: "beauty", categoryKey: "project5Category", descriptionKey: "project5Desc", image: "/assets/project-magic-hands-clinic.svg", url: "https://site-sheila-wjra.vercel.app", palette: "magic", statusKey: "projectPreview", coverMode: "local", coverPath: "/assets/project-hero-magic-hands-clinic.jpg" },
  { number: "06", title: "ALL Integrative", group: "health", categoryKey: "project6Category", descriptionKey: "project6Desc", image: "/assets/project-all-integrative.svg", url: "https://www.allintegrative.site/", palette: "sage", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-all-integrative.webp" },
  { number: "07", title: "Studio Mariane Brito", group: "beauty", categoryKey: "project7Category", descriptionKey: "project7Desc", image: "/assets/project-studio-mariane-brito.svg", url: "https://marianespa-crcp32cn.manus.space/", palette: "mariane", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-studio-mariane-brito.png" },
  { number: "08", title: "InslandTour", group: "travel", categoryKey: "project8Category", descriptionKey: "project8Desc", image: "/assets/project-inslandtour.svg", url: "https://fuzzy-friend-connect.lovable.app", palette: "travel", statusKey: "projectPreview", coverMode: "local", coverPath: "/assets/project-hero-inslandtour.webp" },
  { number: "09", title: "Marian Travel Experience", group: "travel", categoryKey: "project9Category", descriptionKey: "project9Desc", image: "/assets/project-preview-placeholder.svg", url: "https://mariantrip-ynjer5ku.manus.space/", palette: "travel", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-marian-travel.png" },
  { number: "10", title: "Jarlene Chaves Beauty", group: "beauty", categoryKey: "project10Category", descriptionKey: "project10Desc", image: "/assets/project-jarlene-chaves.svg", url: "https://jarlene-chaves-beauty.vercel.app/", palette: "rose", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-jarlene-chaves.webp" },
  { number: "11", title: "Hair Brazil Extensions", group: "beauty", categoryKey: "project11Category", descriptionKey: "project11Desc", image: "/assets/project-preview-placeholder.svg", url: "https://hair-brazil-extensions-two.vercel.app/", palette: "sand", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-hair-brazil.jpg" },
  { number: "12", title: "Le Jardin Spa", group: "beauty", categoryKey: "project12Category", descriptionKey: "project12Desc", image: "/assets/project-le-jardin-spa.svg", url: "https://www.lejardimspa.site/", palette: "spa", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-le-jardin-spa.webp" },
  { number: "13", title: "Josyenne Rodrigues Nails", group: "beauty", categoryKey: "project13Category", descriptionKey: "project13Desc", image: "/assets/project-josyenne-rodrigues.svg", url: "https://site-josy-two.vercel.app/", palette: "rose", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-josyenne.webp" },
  { number: "14", title: "Silvia Braga — Fênix Spa", group: "beauty", categoryKey: "project14Category", descriptionKey: "project14Desc", image: "https://www.silviabraga.com/assets/fenix/brand/silvia-jaleco-fenix-hero.png", url: "https://www.silviabraga.com/", palette: "spa", statusKey: "projectLive", coverMode: "local", coverPath: "/assets/project-hero-silvia-braga.jpg" },
];

const projectGroups = [
  { key: "beauty", id: "projetos-beleza", titleKey: "projectGroupBeauty" },
  { key: "travel", id: "projetos-turismo", titleKey: "projectGroupTravel" },
  { key: "health", id: "projetos-saude", titleKey: "projectGroupHealth" },
] as const;

const specialties = [
  { index: "01", titleKey: "specialty1Title", descriptionKey: "specialty1Desc", itemKeys: ["specialty1a", "specialty1b", "specialty1c", "specialty1d"], termKeys: ["specialty1TermA", "specialty1TermB", "specialty1TermC", "specialty1TermD"], icon: <Layers3 aria-hidden="true" /> },
  { index: "02", titleKey: "specialty2Title", descriptionKey: "specialty2Desc", itemKeys: ["specialty2a", "specialty2b", "specialty2c", "specialty2d"], termKeys: [], icon: <MessageCircle aria-hidden="true" /> },
  { index: "03", titleKey: "specialty3Title", descriptionKey: "specialty3Desc", itemKeys: ["specialty3a", "specialty3b", "specialty3c", "specialty3d"], termKeys: [], icon: <Code2 aria-hidden="true" /> },
];

const processSteps = [
  ["01", "step1Title", "step1Desc"], ["02", "step2Title", "step2Desc"], ["03", "step3Title", "step3Desc"], ["04", "step4Title", "step4Desc"],
] as const;

const faqItems = [
  ["tecnologia", "faq1q", "faq1a"], ["materiais", "faq2q", "faq2a"], ["acompanhamento", "faq3q", "faq3a"], ["outros-paises", "faq4q", "faq4a"], ["orcamento", "faq5q", "faq5a"],
] as const;

// Mostra uma captura da página inicial e usa uma imagem local se a captura não carregar.
function ProjectCoverImage({ url, fallback, preferLocal = false, coverPath }: { url: string; fallback: string; preferLocal?: boolean; coverPath?: string }) {
  // Começa sempre com uma imagem local para evitar telas vazias enquanto a prévia carrega.
  const [activeSource, setActiveSource] = useState(coverPath || fallback);

  useEffect(() => {
    let cancelled = false;
    const localSource = preferLocal ? (coverPath || fallback) : fallback;
    setActiveSource(localSource);
    if (preferLocal || !url) return;

    const previews = [
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=960`,
      `https://image.thum.io/get/noanimate/width/960/crop/700/maxAge/48/${url}`,
    ];
    let index = 0;
    let pendingImage: HTMLImageElement | null = null;
    const tryNextPreview = () => {
      if (cancelled || index >= previews.length) return;
      const nextUrl = previews[index++];
      pendingImage = new window.Image();
      pendingImage.onload = () => {
        if (!cancelled) setActiveSource(nextUrl);
      };
      pendingImage.onerror = tryNextPreview;
      pendingImage.src = nextUrl;
    };
    tryNextPreview();

    return () => {
      cancelled = true;
      if (pendingImage) {
        pendingImage.onload = null;
        pendingImage.onerror = null;
      }
    };
  }, [url, fallback, coverPath, preferLocal]);

  return (
    <img
      src={activeSource}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => {
        if (activeSource !== fallback) setActiveSource(fallback);
      }}
    />
  );
}

export default function Home() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [heroPage, setHeroPage] = useState(0);
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = window.localStorage.getItem("nexcode-language") as LanguageCode | null;
    return saved && LANGUAGE_OPTIONS.some((option) => option.value === saved) ? saved : "pt-BR";
  });
  const copy = COPY[language];
  const t = (key: string) => copy[key] ?? key;
  const whatsappUrl = `https://wa.me/5575999445156?text=${encodeURIComponent(WHATSAPP_MESSAGES[language])}`;
  const localizedProjects = projectData.map((project) => ({
    ...project,
    category: t(project.categoryKey),
    description: t(project.descriptionKey),
  }));
  const heroFeatured = ["Cibelly Studio", "Marian Travel Experience", "Bella Beauty Brazil", "Silvia Braga — Fênix Spa", "Shine Brazilian Salon", "Dani Caye Beauty", "Magic Hands Clinic", "ALL Integrative", "Studio Mariane Brito", "InslandTour", "Hair Brazil Extensions", "Le Jardin Spa", "Josyenne Rodrigues Nails", "Jarlene Chaves Beauty"];
  const heroProjects = [
    ...heroFeatured.flatMap((title) => localizedProjects.find((project) => project.title === title) ?? []),
    ...localizedProjects.filter((project) => !heroFeatured.includes(project.title)),
  ];
  const heroPageSize = 3;
  const heroPageCount = Math.ceil(heroProjects.length / heroPageSize);
  const heroVisibleProjects = heroProjects.slice(heroPage * heroPageSize, heroPage * heroPageSize + heroPageSize);
  const heroPrevPage = () => setHeroPage((page) => (page - 1 + heroPageCount) % heroPageCount);
  const heroNextPage = () => setHeroPage((page) => (page + 1) % heroPageCount);
  const detailedProject = localizedProjects.find((project) => project.title === selectedProject);
  const localizedSpecialties = specialties.map((item) => ({
    ...item,
    title: t(item.titleKey),
    description: t(item.descriptionKey),
    items: item.itemKeys.map(t),
    terms: item.termKeys.map(t),
  }));

  useEffect(() => {
    window.localStorage.setItem("nexcode-language", language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520 && window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const oldOverflow = document.body.style.overflow;
    if (menuOpen) document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (menuOpen) document.body.style.overflow = oldOverflow;
    };
  }, [menuOpen]);


  useEffect(() => {
    const desktopLayout = window.matchMedia("(min-width: 1101px)");
    const closeMenuOnDesktop = () => {
      if (desktopLayout.matches) setMenuOpen(false);
    };
    desktopLayout.addEventListener("change", closeMenuOnDesktop);
    return () => desktopLayout.removeEventListener("change", closeMenuOnDesktop);
  }, []);


  const fadeUp = {
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] },
  } as const;

  return (
    <div className="portfolio-shell">
      <header className={`site-header ${menuOpen ? "menu-is-open" : ""}`} aria-label={t("navContact")}>
        <a className="brand-lockup" href="#inicio" aria-label="Ir para o início" onClick={() => setMenuOpen(false)}>
          <img
            src="/assets/nexcode-n-mark.svg"
            alt={t("brandAlt")}
            className="brand-symbol"
          />
          <span className="brand-wordmark">NEXCODE</span>
        </a>
        <nav className="header-nav" aria-label={t("navContact")}>
          <a href="#especialidades">{t("navServices")}</a>
          <a href="#projetos">{t("navProjects")}</a>
          <a href="#depoimento">{t("navFeedback")}</a>
          <a href="#como-funciona">{t("navProcess")}</a>
          <a href="#contato">{t("navContact")}</a>
          <a href="#sobre">{t("navAbout")}</a>
        </nav>
        <label className="language-picker">
          <span className="sr-only">{t("chooseLanguage")}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)} aria-label={t("chooseLanguage")}>
            {LANGUAGE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span>{t("letsTalk")}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="mobile-navigation" className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-label={t("navProjects")} aria-hidden={!menuOpen} inert={!menuOpen}>
          <a href="#especialidades" onClick={() => setMenuOpen(false)}>{t("navServices")}</a>
          <a href="#projetos" onClick={() => setMenuOpen(false)}>{t("navProjects")}</a>
          <a href="#depoimento" onClick={() => setMenuOpen(false)}>{t("mobileReferences")}</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>{t("navProcess")}</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>{t("navContact")}</a>
          <a href="#sobre" onClick={() => { setMenuOpen(false); }}>{t("navAbout")}</a>
          <a className="mobile-menu-contact" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            <span>{t("letsTalk")}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section
          id="inicio"
          className="hero-section"
          aria-labelledby="hero-title"
        >
          <div className="hero-rail" aria-hidden="true">
            <span>01</span>
            <i />
            <span>{t("railPortfolio")}</span>
          </div>
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
          >
            <span className="pulse-dot" />
            {t("heroKicker")}
          </motion.div>
          <motion.h1
            id="hero-title"
            className="hero-title"
            initial={{ opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            {t("heroWord1")} <em>{t("heroWord2")}</em>
            <br />
            {t("heroWord3")}
          </motion.h1>
          <motion.div className="hero-intro-copy" {...fadeUp}>
            <p>{t("heroIntro")}</p>
            <span>{t("heroOnline")}</span>
          </motion.div>

          <div className="hero-sites" aria-label="Sites criados">
            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.3 }}>
              <p className="hero-sites-eyebrow">
                <span>{t("railPortfolio")}</span>
                <i aria-hidden="true" />
                <span className="hero-sites-count">{localizedProjects.length}</span>
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={heroPage}
                  className="hero-sites-list"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                >
                  {heroVisibleProjects.map((project) => (
                    <li key={project.number}>
                      <a className="hero-site-row" href={project.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${project.title}`}>
                        <span className="hero-site-thumb">
                          <img src={project.coverMode === "local" ? (project.coverPath ?? project.image) : project.image} alt="" loading="lazy" />
                        </span>
                        <span className="hero-site-info">
                          <span className="hero-site-number">{project.number}</span>
                          <strong>{project.title}</strong>
                        </span>
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
              <div className="hero-sites-nav">
                <button type="button" className="hero-sites-arrow" onClick={heroPrevPage} aria-label="Ver sites anteriores">
                  <ArrowLeft aria-hidden="true" />
                </button>
                <span className="hero-sites-pages">{heroPage + 1} / {heroPageCount}</span>
                <button type="button" className="hero-sites-arrow" onClick={heroNextPage} aria-label="Ver próximos sites">
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>

          <div className="hero-footer">
          <p className="hero-signature">{t("heroSignature")}</p>

          <motion.div
            className="hero-bottomline"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <p>
              {t("heroBottom")} <strong>{t("heroBottomStrong")}</strong>
            </p>
            <div className="hero-actions">
              <a className="hero-services-cta" href="#especialidades">
                <span>{t("ctaServices")}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
              <a className="hero-projects-cta" href="#projetos">
                <span>{t("ctaProjects")}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
              <a className="hero-reference-cta" href="#depoimento">
                <span>{t("ctaReferences")}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
              <a className="hero-services-cta" href="#duvidas">
                <span>{t("ctaQuestions")}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
              <a className="hero-projects-cta" href="#sobre">
                <span>{t("navAbout")}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
              <a className="primary-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
                <span>{t("ctaIdea")}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </motion.div>
          </div>
        </section>

        <section id="avaliacoes" className="reviews-strip" aria-label={t("reviewsEyebrow")}>
          <motion.div className="reviews-strip-inner" {...fadeUp}>
            <div className="reviews-brand">
              <svg className="reviews-google-logo" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
              </svg>
              <div className="reviews-stars" role="img" aria-label={t("reviewsStarsLabel")}>
                <Star aria-hidden="true" fill="currentColor" />
                <Star aria-hidden="true" fill="currentColor" />
                <Star aria-hidden="true" fill="currentColor" />
                <Star aria-hidden="true" fill="currentColor" />
                <Star aria-hidden="true" fill="currentColor" />
              </div>
            </div>
            <a className="reviews-strip-text reviews-strip-link" href="https://g.page/r/CVXi5YcE24pTECE" target="_blank" rel="noreferrer">{t("reviewsTitle")}</a>
            <a className="reviews-strip-cta" href="https://g.page/r/CVXi5YcE24pTECE/review" target="_blank" rel="noreferrer">
              <span>{t("reviewsCta")}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        </section>

        <section id="especialidades" className="intro-section" aria-labelledby="intro-title">
          <div className="section-rail" aria-hidden="true">
            <span>02</span>
            <i />
            <span>{t("railWhat")}</span>
          </div>
          <motion.div className="intro-heading" {...fadeUp}>
            <p className="eyebrow">{t("presenceEyebrow")}</p>
            <h2 id="intro-title">{t("introTitle")}</h2>
          </motion.div>
          <motion.p className="intro-statement" {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }}>
            {t("introStatement")}
          </motion.p>

          <div className="specialty-list">
            {localizedSpecialties.map((item, index) => (
              <motion.article
                className="specialty-item"
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="specialty-index">{item.index}</div>
                <div className="specialty-icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className="specialty-services">
                    {item.items.map((service) => <li key={service}>{service}</li>)}
                  </ul>
                  {item.terms.length > 0 && (
                    <ul className="specialty-terms">
                      {item.terms.map((term) => <li key={term}>{term}</li>)}
                    </ul>
                  )}
                </div>
                <MoveDownRight className="specialty-arrow" aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="process-section" aria-labelledby="process-title">
          <div className="section-rail" aria-hidden="true">
            <span>03</span>
            <i />
            <span>{t("railProcess")}</span>
          </div>
          <motion.div className="process-heading" {...fadeUp}>
            <p className="eyebrow">{t("processEyebrow")}</p>
            <h2 id="process-title">{t("processTitle")}</h2>
          </motion.div>
          <div className="process-list">
            {processSteps.map(([number, titleKey, descKey], index) => (
              <motion.article key={number} {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.09 }} whileHover={{ y: -4 }}>
                <span>{number}</span><h3>{t(titleKey)}</h3><p>{t(descKey)}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projetos" className="projects-section" aria-labelledby="projects-title">
          <div className="projects-heading">
            <div className="section-rail section-rail-dark" aria-hidden="true">
              <span>04</span>
              <i />
              <span>{t("railSelection")}</span>
            </div>
            <motion.div {...fadeUp}>
              <p className="eyebrow eyebrow-light">{t("selectionEyebrow")}</p>
              <h2 id="projects-title">{t("projectsTitle")}</h2>
            </motion.div>
            <motion.p {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.08 }}>
              {t("projectsIntro")}
            </motion.p>
          </div>

          <motion.nav className="project-category-nav" aria-label={t("projectGroupsNav")} {...fadeUp}>
            {projectGroups.map((group) => (
              <a className="project-category-link" href={`#${group.id}`} key={group.id}>
                {t(group.titleKey)}
                <span>{String(localizedProjects.filter((project) => project.group === group.key).length).padStart(2, "0")}</span>
              </a>
            ))}
          </motion.nav>
          <div className="project-group-list">
            {projectGroups.map((group) => (
              <section className="project-group" id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
                <motion.div className="project-group-heading" {...fadeUp}>
                  <h3 id={`${group.id}-title`}>{t(group.titleKey)}</h3>
                  <span>{String(localizedProjects.filter((project) => project.group === group.key).length).padStart(2, "0")}</span>
                </motion.div>
                <div className="project-list">
                  {localizedProjects.filter((project) => project.group === group.key).map((project, index) => (
              <motion.article
                className={`project-card project-${project.palette}`}
                key={project.title}
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.23, 1, 0.32, 1] }}
              >
                {project.url ? (
                  <a className="project-visual" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${t("viewProject")}: ${project.title}`}>
                    <div className="project-browser" aria-hidden="true">
                      <div className="browser-chrome"><span /><span /><span /></div>
                      <div className="project-screen">
                        <ProjectCoverImage url={project.url} fallback={project.image} preferLocal={project.coverMode === "local"} coverPath={project.coverPath} />
                        <div className="screen-copy"><span>{project.number} / {t(project.statusKey)}</span><strong>{project.title}</strong></div>
                      </div>
                    </div>
                  </a>
                ) : (
                  <button type="button" className="project-visual project-visual-button" onClick={() => setSelectedProject(project.title)} aria-label={`${t("viewDetails")}: ${project.title}`}>
                    <div className="project-browser" aria-hidden="true">
                      <div className="browser-chrome"><span /><span /><span /></div>
                      <div className="project-screen">
                        <ProjectCoverImage url={project.url} fallback={project.image} preferLocal={project.coverMode === "local"} coverPath={project.coverPath} />
                        <div className="screen-copy"><span>{project.number} / {t(project.statusKey)}</span><strong>{project.title}</strong></div>
                      </div>
                    </div>
                  </button>
                )}
                <div className="project-card-copy">
                  <div className="project-card-meta"><span>{project.number}</span><span>{project.category}</span></div>
                  <p className="project-description">{project.description}</p>
                  {project.url ? (
                    <a className="project-card-link" href={project.url} target="_blank" rel="noopener noreferrer">{t("viewProject")} <ArrowUpRight aria-hidden="true" /></a>
                  ) : (
                    <button type="button" className="project-card-link" onClick={() => setSelectedProject(project.title)}>{t("viewDetails")} <ArrowUpRight aria-hidden="true" /></button>
                  )}
                </div>
                  </motion.article>
                ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section id="depoimento" className="feedback-section" aria-labelledby="feedback-title">
          <div className="section-rail" aria-hidden="true"><span>05</span><i /><span>{t("railFeedback")}</span></div>
          <motion.div className="feedback-layout reference-layout" {...fadeUp}>
            <div>
              <p className="eyebrow">{t("realReference")}</p>
              <h2 id="feedback-title">{t("feedbackTitle")}</h2>
            </div>
            <figure className="feedback-quote">
              <blockquote>{t("quote")}</blockquote>
              <figcaption><span>—</span> Mara Hair</figcaption>
            </figure>
            <div className="reference-media" aria-label="Cinco feedbacks reais de clientes, sem duplicatas">
              <figure className="reference-shot" key="Dani Caye Beauty">
                <a href="/assets/feedback-daniana.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Ampliar feedback de Dani Caye Beauty">
                  <img src="/assets/feedback-daniana.jpeg" alt="Print de feedback enviado por Dani Caye Beauty sobre um projeto da Nexcode Systems" loading="lazy" decoding="async" />
                </a>
                <figcaption>Dani Caye Beauty</figcaption>
              </figure>
              <figure className="reference-shot" key="Mara Hair">
                <a href="/assets/feedback-mara-hair.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Ampliar feedback de Mara Hair">
                  <img src="/assets/feedback-mara-hair.jpeg" alt="Print de feedback enviado por Mara Hair sobre um projeto da Nexcode Systems" loading="lazy" decoding="async" />
                </a>
                <figcaption>Mara Hair</figcaption>
              </figure>
              <figure className="reference-shot" key="Cibelly Studio">
                <a href="/assets/feedback-cibelly.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Ampliar feedback de Cibelly Studio">
                  <img src="/assets/feedback-cibelly.jpeg" alt="Print de feedback enviado por Cibelly Studio sobre um projeto da Nexcode Systems" loading="lazy" decoding="async" />
                </a>
                <figcaption>Cibelly Studio</figcaption>
              </figure>
              <figure className="reference-shot" key="Marian Travel Experience">
                <a href="/assets/feedback-marian-travel.webp" target="_blank" rel="noopener noreferrer" aria-label="Ampliar feedback de Marian Travel Experience">
                  <img src="/assets/feedback-marian-travel.webp" alt="Print de feedback enviado por Marian Travel Experience sobre um projeto da Nexcode Systems" loading="lazy" decoding="async" />
                </a>
                <figcaption>Marian Travel Experience</figcaption>
              </figure>
              <figure className="reference-shot" key="Mariane Brito">
                <a href="/assets/feedback-mariane-brito.webp" target="_blank" rel="noopener noreferrer" aria-label="Ampliar feedback de Mariane Brito">
                  <img src="/assets/feedback-mariane-brito.webp" alt="Print de feedback enviado por Mariane Brito sobre um projeto da Nexcode Systems" loading="lazy" decoding="async" />
                </a>
                <figcaption>Mariane Brito</figcaption>
              </figure>
            </div>
          </motion.div>
        </section>

        <section id="duvidas" className="faq-section" aria-labelledby="faq-title">
          <div className="section-rail" aria-hidden="true">
            <span>06</span>
            <i />
            <span>{t("railQuestions")}</span>
          </div>
          <motion.div className="faq-layout" {...fadeUp}>
            <div>
              <p className="eyebrow">{t("questionsEyebrow")}</p>
              <h2 id="faq-title">{t("faqTitle")}</h2>
            </div>
            <Accordion type="single" collapsible className="faq-accordion">
              {faqItems.map(([value, questionKey, answerKey]) => <AccordionItem key={value} value={value}><AccordionTrigger>{t(questionKey)}</AccordionTrigger><AccordionContent>{t(answerKey)}</AccordionContent></AccordionItem>)}
            </Accordion>
          </motion.div>
        </section>

        <section id="contato" className="contact-section" aria-labelledby="contact-title">
          <div className="section-rail" aria-hidden="true">
            <span>07</span>
            <i />
            <span>{t("railContact")}</span>
          </div>
          <motion.div className="contact-content" {...fadeUp}>
            <p className="eyebrow">{t("contactEyebrow")}</p>
            <h2 id="contact-title">{t("contactTitle")}</h2>
            <p className="contact-description">{t("contactDesc")}</p>
            <a className="contact-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
              <span>{t("contactCta")}</span>
              <MessageCircle aria-hidden="true" />
            </a>
          </motion.div>
        </section>

        <section id="sobre" className="about-section" aria-labelledby="about-title">
          <div className="section-rail" aria-hidden="true">
            <span>08</span>
            <i />
            <span>{t("railAbout")}</span>
          </div>
          <motion.div className="about-content" {...fadeUp}>
            <p className="about-eyebrow">NEXCODE</p>
            <h2 id="about-title">{t("aboutTitle")}</h2>
            <p className="about-greeting">{t("aboutGreeting")}</p>
            <div className="about-text">
              <p>{t("aboutBody1")}</p>
              <p>{t("aboutBody2")}</p>
              <p>{t("aboutBody3")}</p>
            </div>
            <div className="about-signature">
              <p className="about-signature-name">Jorge Henrique</p>
              <p className="about-signature-role">{t("aboutSignatureRole")}</p>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand-lockup" href="#inicio" aria-label="Voltar ao início">
          <img src="/assets/nexcode-n-mark.svg" alt="" className="brand-symbol" />
          <span className="brand-wordmark">NEXCODE</span>
        </a>
        <p>{t("footerServices")}</p>
        <p>© {new Date().getFullYear()} — {t("footerBuilt")}</p>
      </footer>

      <div className="floating-socials" role="group" aria-label="Redes sociais da Nexcode Systems">
        <a
          className="floating-instagram"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram · @nexcode_systems"
          aria-label="Instagram da Nexcode Systems"
        >
          <Instagram aria-hidden="true" />
        </a>
        <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp">
          <MessageCircle aria-hidden="true" />
        </a>
      </div>
      <button
        className={`back-to-top ${showBackToTop ? "is-visible" : ""}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        aria-label="Subir ao topo"
      >
        <ArrowUp aria-hidden="true" />
        <span>Topo</span>
      </button>
      {detailedProject && (
        <div className="project-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button type="button" className="project-modal-close" aria-label={t("closeDetails")} onClick={() => setSelectedProject(null)}><X aria-hidden="true" /></button>
            <img src={detailedProject.image} alt="" />
            <div className="project-modal-body">
              <span className="project-modal-status">{t(detailedProject.statusKey)} · {detailedProject.category}</span>
              <h2 id="project-modal-title">{detailedProject.title}</h2>
              <p>{detailedProject.description}</p>
              <small>{t("repoNoLink")}</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
