export type ExperienceLocale = 'en' | 'pt';

export type ExperienceEntry = {
  slug: string;
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate?: string;
  location?: string;
  scope: string;
  resumeSummary: string;
  contributions: readonly string[];
  technologies: string;
  impact?: string;
};

export const experienceEntries: Record<ExperienceLocale, readonly ExperienceEntry[]> = {
  en: [
    {
      slug: 'xp-inc', company: 'XP Inc.', role: 'Software Engineer', period: 'June 2024 – Present', startDate: '2024-06', location: 'Brazil · Hybrid',
      scope: 'I work across critical advisor onboarding and financial planning experiences, modernizing frontend systems while integrating with backend services and operational workflows.',
      resumeSummary: 'Modernized critical React and TypeScript microfrontend onboarding, contributing to an approximately 80% reduction in advisor registration time; advanced the planning platform and automated manual operations with .NET.',
      contributions: [
        'Led the frontend modernization of critical onboarding systems with React and TypeScript in a microfrontend architecture; the redesign reduced advisor registration time by approximately 80%.',
        'Refactored legacy frontend applications and integrated them with .NET backend services and Azure, with a focus on performance, code quality, and maintainability.',
        'Contributed to the financial planning platform evolution from v2 to v3, including advisor and client journeys, goal tracking, and lifecycle management.',
        'Implemented automated unit and end-to-end coverage with Jest and Playwright, and contributed to technical decisions, code reviews, and engineering standards.',
        'Replaced manual Excel-based operations with an integrated TypeScript and .NET 7–8 system, including automated authentication and data validation that reduced operational errors.',
      ],
      technologies: 'React · Redux · TypeScript · .NET 7–8 · Azure · Jest · Playwright',
      impact: 'Advisor registration time reduced by approximately 80%. Automation of Excel-based operations also reduced operational errors.',
    },
    {
      slug: 'd4sign', company: 'D4Sign', role: 'Full Stack Developer', period: 'June 2023 – June 2024', startDate: '2023-06', endDate: '2024-06', location: 'Brazil · Hybrid',
      scope: 'I developed and maintained backend capabilities for a digital signature and document workflow platform, including cloud integrations, document processing, and applied AI.',
      resumeSummary: 'Built PHP and CodeIgniter backend features, AWS integrations, document processing pipelines, and a ChatGPT API-powered legal analysis and contract-scoring engine.',
      contributions: [
        'Delivered backend features primarily with PHP and CodeIgniter, while maintaining and improving legacy code.',
        'Integrated AWS services into existing systems to support backend operations and reliability.',
        'Built and enhanced PDF processing pipelines, including PDF/A conversion for long-term validity and contributions to PDF-X support.',
        'Implemented a document analysis engine using ChatGPT APIs for automated legal review and contract scoring aligned with Brazilian regulatory requirements.',
        'Fixed defects, improved performance, and supported stable releases through CI/CD pipelines and unit testing.',
      ],
      technologies: 'PHP · CodeIgniter · AWS · ChatGPT APIs · Unit testing · CI/CD',
    },
    {
      slug: 'vindi', company: 'Vindi', role: 'Full Stack Developer', period: '2021 – 2023', startDate: '2021', endDate: '2023', location: 'Brazil · Hybrid',
      scope: 'I worked on modernization of a Ruby platform for recurring payments and billing, spanning its React interface, backend integrations, reusable UI, and test coverage.',
      resumeSummary: 'Led a Ruby platform modernization to React and Material UI, built reusable design-system components and full-stack integrations, and improved Jest coverage.',
      contributions: [
        'Led the Ruby platform modernization from Bootstrap interfaces to React and Material UI, alongside an internal design system.',
        'Built and standardized reusable React components to improve consistency and support frontend development across the product.',
        'Delivered full-stack integrations between React components and Ruby backend services.',
        'Refactored legacy code and added Jest testing to improve maintainability and reduce regressions during the migration.',
      ],
      technologies: 'React · Material UI · Ruby · Ruby on Rails · Jest · Bootstrap',
    },
    {
      slug: 'banco-original', company: 'Banco Original', role: 'Full Stack Developer – Data Analytics', period: '2020 – 2021', startDate: '2020', endDate: '2021', location: 'Brazil · Remote',
      scope: 'I developed data analytics and reporting capabilities for financial workflows, connecting a Ruby/Sinatra application to Oracle data and executive dashboards.',
      resumeSummary: 'Developed a Sinatra and Oracle analytics platform and ETL pipelines for executive financial dashboards; automated reporting workflows.',
      contributions: [
        'Built a Ruby and Sinatra data analytics platform with reporting and dashboard capabilities.',
        'Developed ETL pipelines to extract and transform information from Oracle databases for financial dashboards.',
        'Created interactive reporting for C-level executives covering credit, outstanding balances, and financial KPIs.',
        'Automated financial reporting and analytics workflows to improve data accuracy and reduce manual analysis.',
      ],
      technologies: 'Ruby · Sinatra · Oracle Database · ETL · Financial analytics',
    },
    {
      slug: 'integral-trust', company: 'Integral Trust', role: 'Frontend Developer', period: '2019', startDate: '2019',
      scope: 'Frontend development and software testing.',
      resumeSummary: 'Worked on AngularJS frontend development, Playwright, and manual and integration testing.',
      contributions: [
        'Worked on AngularJS frontend development, Playwright, and manual and integration testing.',
      ],
      technologies: 'AngularJS · Playwright · Manual testing · Integration testing',
    },
  ],
  pt: [
    {
      slug: 'xp-inc', company: 'XP Inc.', role: 'Engenheiro de Software', period: 'Junho de 2024 – Atual', startDate: '2024-06', location: 'Brasil · Híbrido',
      scope: 'Atuo em experiências críticas de cadastro de assessores e planejamento financeiro, modernizando sistemas frontend e integrando serviços backend e fluxos operacionais.',
      resumeSummary: 'Modernizei o cadastro crítico de assessores com React e TypeScript em microfrontends, contribuindo para reduzir o tempo de registro em aproximadamente 80%; evoluí a plataforma de planejamento e automatizei operações manuais com .NET.',
      contributions: [
        'Liderei a modernização frontend de sistemas críticos de cadastro com React e TypeScript em uma arquitetura de microfrontends; o redesenho reduziu o tempo de registro de assessores em aproximadamente 80%.',
        'Refatorei aplicações frontend legadas e as integrei a serviços backend em .NET e Azure, com foco em desempenho, qualidade de código e manutenção.',
        'Contribuí para a evolução da plataforma de planejamento financeiro da versão 2 para a 3, incluindo jornadas de assessores e clientes, acompanhamento de metas e gestão do ciclo de vida.',
        'Implementei testes automatizados unitários e end-to-end com Jest e Playwright e contribuí para decisões técnicas, revisões de código e padrões de engenharia.',
        'Substituí processos operacionais manuais em Excel por um sistema integrado com TypeScript e .NET 7–8, incluindo autenticação automatizada e validação de dados que reduziu erros operacionais.',
      ],
      technologies: 'React · Redux · TypeScript · .NET 7–8 · Azure · Jest · Playwright',
      impact: 'O tempo de cadastro de assessores foi reduzido em aproximadamente 80%. A automação dos processos em Excel também reduziu erros operacionais.',
    },
    {
      slug: 'd4sign', company: 'D4Sign', role: 'Desenvolvedor Full Stack', period: 'Junho de 2023 – Junho de 2024', startDate: '2023-06', endDate: '2024-06', location: 'Brasil · Híbrido',
      scope: 'Desenvolvi e mantive recursos backend para uma plataforma de assinatura digital e fluxos de documentos, incluindo integrações em nuvem, processamento de documentos e aplicação de IA.',
      resumeSummary: 'Desenvolvi recursos backend com PHP e CodeIgniter, integrações AWS, pipelines de documentos e um mecanismo de análise jurídica e pontuação de contratos com APIs da ChatGPT.',
      contributions: [
        'Entreguei recursos backend principalmente com PHP e CodeIgniter, mantendo e aprimorando código legado.',
        'Integrei serviços AWS a sistemas existentes para apoiar operações backend e confiabilidade.',
        'Criei e evoluí pipelines de processamento de PDF, incluindo conversão para PDF/A para validade de longo prazo e contribuições ao suporte a PDF-X.',
        'Implementei um mecanismo de análise de documentos com APIs da ChatGPT para revisão jurídica automatizada e pontuação de contratos alinhada a requisitos regulatórios brasileiros.',
        'Corrigi defeitos, melhorei desempenho e apoiei entregas estáveis com pipelines de CI/CD e testes unitários.',
      ],
      technologies: 'PHP · CodeIgniter · AWS · APIs da ChatGPT · Testes unitários · CI/CD',
    },
    {
      slug: 'vindi', company: 'Vindi', role: 'Desenvolvedor Full Stack', period: '2021 – 2023', startDate: '2021', endDate: '2023', location: 'Brasil · Híbrido',
      scope: 'Atuei na modernização de uma plataforma Ruby de pagamentos recorrentes e cobrança, abrangendo a interface React, integrações backend, componentes reutilizáveis e cobertura de testes.',
      resumeSummary: 'Liderei a modernização de uma plataforma Ruby para React e Material UI, criei componentes reutilizáveis de design system e integrações Full Stack e evoluí a cobertura com Jest.',
      contributions: [
        'Liderei a modernização da plataforma Ruby, migrando interfaces Bootstrap para React e Material UI junto a um design system interno.',
        'Criei e padronizei componentes React reutilizáveis para melhorar a consistência e apoiar o desenvolvimento frontend do produto.',
        'Entreguei integrações Full Stack entre componentes React e serviços backend em Ruby.',
        'Refatorei código legado e adicionei testes com Jest para melhorar a manutenção e reduzir regressões durante a migração.',
      ],
      technologies: 'React · Material UI · Ruby · Ruby on Rails · Jest · Bootstrap',
    },
    {
      slug: 'banco-original', company: 'Banco Original', role: 'Desenvolvedor Full Stack – Data Analytics', period: '2020 – 2021', startDate: '2020', endDate: '2021', location: 'Brasil · Remoto',
      scope: 'Desenvolvi recursos de analytics e relatórios para fluxos financeiros, conectando uma aplicação Ruby/Sinatra a dados Oracle e dashboards executivos.',
      resumeSummary: 'Desenvolvi uma plataforma de analytics com Sinatra e Oracle e pipelines ETL para dashboards financeiros executivos; automatizei fluxos de relatórios.',
      contributions: [
        'Desenvolvi uma plataforma de analytics com Ruby e Sinatra, com recursos de relatórios e dashboards.',
        'Criei pipelines ETL para extrair e transformar informações de bancos Oracle e alimentar dashboards financeiros.',
        'Criei relatórios interativos para executivos C-level sobre crédito, saldos em aberto e indicadores financeiros.',
        'Automatizei fluxos de relatórios financeiros e analytics para melhorar a precisão dos dados e reduzir análises manuais.',
      ],
      technologies: 'Ruby · Sinatra · Oracle Database · ETL · Analytics financeiro',
    },
    {
      slug: 'integral-trust', company: 'Integral Trust', role: 'Desenvolvedor Frontend', period: '2019', startDate: '2019',
      scope: 'Desenvolvimento frontend e testes de software.',
      resumeSummary: 'Atuei no desenvolvimento frontend com AngularJS, Playwright e testes manuais e de integração.',
      contributions: [
        'Atuei no desenvolvimento frontend com AngularJS, Playwright e testes manuais e de integração.',
      ],
      technologies: 'AngularJS · Playwright · Testes manuais · Testes de integração',
    },
  ],
} as const;

export const educationAndLanguages = {
  en: {
    educationHeading: 'Education',
    educationDescription: 'Academic and professional education.',
    education: [
      { institution: 'UNIVAG University', qualification: 'Engineering Degree', year: '2015' },
      { institution: 'Faculdade Afirmativo', qualification: 'Occupational Safety Engineering, Postgraduate', year: '2016' },
      { institution: 'Le Wagon', qualification: 'Computer Programming, 182', year: '2018' },
    ],
    languagesHeading: 'Languages',
    languages: [['Portuguese', 'Native'], ['English', 'Advanced']],
  },
  pt: {
    educationHeading: 'Formação',
    educationDescription: 'Formação acadêmica e profissional.',
    education: [
      { institution: 'UNIVAG University', qualification: 'Graduação em Engenharia', year: '2015' },
      { institution: 'Faculdade Afirmativo', qualification: 'Engenharia de Segurança do Trabalho, Pós-graduação', year: '2016' },
      { institution: 'Le Wagon', qualification: 'Programação de Computadores, 182', year: '2018' },
    ],
    languagesHeading: 'Idiomas',
    languages: [['Português', 'Nativo'], ['Inglês', 'Avançado']],
  },
} as const;
