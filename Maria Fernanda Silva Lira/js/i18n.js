const I18N_STORAGE_KEY = 'portfolio-lang';

const translations = {
    pt: {
        'meta.title': 'Maria Fernanda Silva Lira | Portfólio',
        'nav.brand': 'Maria Fernanda Silva Lira',
        'nav.home': 'Início',
        'nav.about': 'Sobre',
        'nav.education': 'Formação',
        'nav.skills': 'Habilidades',
        'nav.experience': 'Experiência',
        'nav.projects': 'Projetos',
        'nav.contact': 'Contato',
        'nav.lang': 'Alternar idioma',
        'skip.main': 'Ir para o conteúdo principal',
        'hero.greeting': 'Olá, recrutador(a)!',
        'hero.manifesto': 'Construindo soluções web modernas com foco em desempenho, experiência do usuário e escalabilidade.',
        'hero.projects': 'Ver Projetos',
        'hero.linkedin': 'LinkedIn',
        'hero.email': 'E-mail',
        'hero.cv': 'Baixar currículo',
        'hero.photoAlt': 'Foto de Maria Fernanda Silva Lira',
        'about.eyebrow': '• Sobre mim •',
        'about.title': 'Minha atuação em tecnologia',
        'about.h1': 'Analista de TI com foco em Front-End',
        'about.p1': 'Profissional de TI atuando como Analista de TI, com experiência em suporte técnico, infraestrutura e desenvolvimento de aplicações web modernas.',
        'about.p2': 'Venho direcionando minha evolução para desenvolvimento Front-End com React, TypeScript, JavaScript, HTML, CSS e Tailwind CSS, criando interfaces responsivas, dashboards administrativos e aplicações integradas a APIs REST.',
        'about.p3': 'Também possuo conhecimentos em backend com Python/FastAPI e bancos relacionais, o que fortalece minha visão Full Stack para desenvolvimento de soluções escaláveis.',
        'about.goalTitle': 'Objetivo profissional',
        'about.goal': 'Contribuir com desenvolvimento de sistemas, suporte técnico, infraestrutura e soluções tecnológicas que gerem eficiência, organização e melhoria contínua.',
        'about.toolsTitle': 'Ferramentas de estudo',
        'about.tools': 'Uso ferramentas de IA no fluxo de pesquisa, prototipação e revisão de código, sempre validando decisões técnicas e integrações entre front-end e back-end.',
        'edu.eyebrow': '• Formação acadêmica •',
        'edu.title': 'Base em tecnologia e evolução contínua',
        'edu.ads': 'Análise e Desenvolvimento de Sistemas',
        'edu.adsMeta': 'Graduação concluída',
        'edu.adsDesc': 'Formação que consolidou fundamentos de desenvolvimento de software, lógica de programação, bancos de dados, engenharia de requisitos e arquitetura de sistemas.',
        'edu.post': 'Pós-graduação em Desenvolvimento Full Stack',
        'edu.postMeta': 'Em andamento',
        'edu.postDesc': 'Aprimoramento em aplicações web modernas, integrações com APIs, boas práticas de front-end e back-end, além de foco em escalabilidade e experiência do usuário.',
        'skills.eyebrow': '• Stack técnico •',
        'skills.title': 'Habilidades',
        'exp.eyebrow': '• Experiência profissional •',
        'exp.title': 'Minha jornada',
        'proj.eyebrow': '• Projetos •',
        'proj.title': 'Trabalhos em destaque',
        'proj.featured': 'Projeto em destaque',
        'proj.demo': 'Demo',
        'proj.code': 'Código',
        'proj.repo': 'Ver repositório',
        'proj.wip': 'Em melhorias',
        'contact.eyebrow': '• Contato •',
        'contact.title': 'Vamos conversar?',
        'footer.rights': 'Todos os direitos reservados.',
        'typing.phrases': ['Maria Fernanda Silva Lira', 'Analista de TI Junior', 'Desenvolvedora Front-End']
    },
    en: {
        'meta.title': 'Maria Fernanda Silva Lira | Portfolio',
        'nav.brand': 'Maria Fernanda Silva Lira',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.education': 'Education',
        'nav.skills': 'Skills',
        'nav.experience': 'Experience',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'nav.lang': 'Switch language',
        'skip.main': 'Skip to main content',
        'hero.greeting': 'Hello there!',
        'hero.manifesto': 'Building modern web solutions focused on performance, user experience, and scalability.',
        'hero.projects': 'View Projects',
        'hero.linkedin': 'LinkedIn',
        'hero.email': 'Email',
        'hero.cv': 'Download resume',
        'hero.photoAlt': 'Photo of Maria Fernanda Silva Lira',
        'about.eyebrow': '• About me •',
        'about.title': 'My work in technology',
        'about.h1': 'IT Analyst focused on Front-End',
        'about.p1': 'IT professional working as an IT Analyst with experience in technical support, infrastructure, and modern web application development.',
        'about.p2': 'I am growing in Front-End development with React, TypeScript, JavaScript, HTML, CSS, and Tailwind CSS, building responsive interfaces, admin dashboards, and apps integrated with REST APIs.',
        'about.p3': 'I also have backend knowledge with Python/FastAPI and relational databases, strengthening my Full Stack vision for scalable solutions.',
        'about.goalTitle': 'Professional goal',
        'about.goal': 'Contribute to system development, technical support, infrastructure, and technology solutions that drive efficiency, organization, and continuous improvement.',
        'about.toolsTitle': 'Learning tools',
        'about.tools': 'I use AI tools in research, prototyping, and code review workflows, always validating technical decisions and front-end/back-end integrations.',
        'edu.eyebrow': '• Academic background •',
        'edu.title': 'Technology foundation and continuous growth',
        'edu.ads': 'Systems Analysis and Development',
        'edu.adsMeta': 'Degree completed',
        'edu.adsDesc': 'Degree that consolidated software development fundamentals, programming logic, databases, requirements engineering, and system architecture.',
        'edu.post': 'Postgraduate in Full Stack Development',
        'edu.postMeta': 'In progress',
        'edu.postDesc': 'Advanced study in modern web apps, API integrations, front-end and back-end best practices, with focus on scalability and user experience.',
        'skills.eyebrow': '• Tech stack •',
        'skills.title': 'Skills',
        'exp.eyebrow': '• Professional experience •',
        'exp.title': 'My journey',
        'proj.eyebrow': '• Projects •',
        'proj.title': 'Featured work',
        'proj.featured': 'Featured project',
        'proj.demo': 'Demo',
        'proj.code': 'Code',
        'proj.repo': 'View repository',
        'proj.wip': 'In progress',
        'contact.eyebrow': '• Contact •',
        'contact.title': "Let's talk?",
        'footer.rights': 'All rights reserved.',
        'typing.phrases': ['Maria Fernanda Silva Lira', 'Junior IT Analyst', 'Front-End Developer']
    }
};

function getStoredLang() {
    const saved = localStorage.getItem(I18N_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'pt';
}

function applyLanguage(lang) {
    const dict = translations[lang] || translations.pt;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria');
        if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    if (dict['meta.title']) document.title = dict['meta.title'];

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = lang === 'en' ? 'PT' : 'EN';
        langToggle.setAttribute('aria-label', dict['nav.lang']);
    }

    window.portfolioTypingPhrases = dict['typing.phrases'];
    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang } }));
    localStorage.setItem(I18N_STORAGE_KEY, lang);
}

function initI18n() {
    const lang = getStoredLang();
    applyLanguage(lang);

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            applyLanguage(getStoredLang() === 'pt' ? 'en' : 'pt');
        });
    }
}

document.addEventListener('DOMContentLoaded', initI18n);
