export type ResumeLocale = 'en' | 'pt';

export const resumeCopy = {
  en: {
    title: 'Resume', description: 'Thiago Colman — Full Stack Software Engineer with 6+ years of experience, strong React and TypeScript experience, broader backend technologies, AI-enabled workflows, communication, and technical ownership.', eyebrow: 'RESUME / 06',
    name: 'Thiago Colman', role: 'Full Stack Software Engineer', position: 'Software Engineer', print: 'Print / Save as PDF',
    summaryLabel: 'Professional summary', summary: 'I turn complex problems into products that deliver meaningful value. I bring 6+ years of professional experience across frontend and backend engineering, with my strongest experience in React and TypeScript. My broader toolkit includes Ruby on Rails, Sinatra, PHP, CodeIgniter, and Node.js. I use AI tools for problem analysis, implementation planning, pair programming, code generation and review, and test improvement. I communicate technical decisions clearly and take ownership from discovery through delivery.',
    skills: 'Technical skills', experience: 'Professional experience', current: 'Current', company: 'XP Inc.', roleDetails: 'Software Engineer working across Full Stack engineering.',
    impact: 'Selected impact', impactDetails: 'Contributed to a redesign of advisor onboarding workflows that reduced registration time by approximately 80%.',
    selected: 'Selected projects', projectEscala: 'Native iOS application built with Swift, SwiftUI, and SwiftData.', projectLab: 'Reusable design-system components and Storybook project built with React and TypeScript.',
    categories: [
      ['Frontend · strongest experience', 'React · TypeScript · JavaScript'],
      ['Backend', 'Ruby on Rails · Sinatra · PHP · CodeIgniter · Node.js'],
      ['Mobile', 'Swift · SwiftUI'],
      ['Data', 'PostgreSQL · Elasticsearch'],
      ['Architecture', 'Microfrontends · REST APIs · System design · Legacy system integration'],
      ['Testing', 'Jest · Playwright · RSpec · Selenium · Cucumber · Capybara'],
      ['Infrastructure', 'Docker · Kubernetes · AWS · Azure · Google Cloud · CI/CD'],
      ['AI engineering', 'AI-assisted development · AI pair programming · Implementation planning · Test improvement and generation'],
    ],
  },
  pt: {
    title: 'Currículo', description: 'Thiago Colman — Engenheiro de Software Full Stack com mais de 6 anos de experiência, forte atuação com React e TypeScript, tecnologias backend, fluxos com IA, comunicação e responsabilidade técnica.', eyebrow: 'CURRÍCULO / 06',
    name: 'Thiago Colman', role: 'Engenheiro de Software Full Stack', position: 'Engenheiro de Software', print: 'Imprimir / Salvar como PDF',
    summaryLabel: 'Resumo profissional', summary: 'Transformo problemas complexos em produtos que geram valor real. Tenho mais de 6 anos de experiência profissional em engenharia frontend e backend, com minha maior experiência em React e TypeScript. Meu repertório também inclui Ruby on Rails, Sinatra, PHP, CodeIgniter e Node.js. Uso ferramentas de IA para análise de problemas, planejamento de implementação, programação em parceria, geração e revisão de código e melhoria de testes. Comunico decisões técnicas com clareza e assumo responsabilidade da descoberta à entrega.',
    skills: 'Competências técnicas', experience: 'Experiência profissional', current: 'Atual', company: 'XP Inc.', roleDetails: 'Engenheiro de Software com atuação em engenharia Full Stack.',
    impact: 'Impacto em destaque', impactDetails: 'Contribuí para o redesenho do fluxo de cadastro de assessores, que reduziu o tempo de registro em aproximadamente 80%.',
    selected: 'Projetos selecionados', projectEscala: 'Aplicativo iOS nativo desenvolvido com Swift, SwiftUI e SwiftData.', projectLab: 'Componentes reutilizáveis de design system e projeto Storybook desenvolvidos com React e TypeScript.',
    categories: [
      ['Frontend · maior experiência', 'React · TypeScript · JavaScript'],
      ['Backend', 'Ruby on Rails · Sinatra · PHP · CodeIgniter · Node.js'],
      ['Mobile', 'Swift · SwiftUI'],
      ['Dados', 'PostgreSQL · Elasticsearch'],
      ['Arquitetura', 'Microfrontends · APIs REST · System design · Integração com sistemas legados'],
      ['Testes', 'Jest · Playwright · RSpec · Selenium · Cucumber · Capybara'],
      ['Infraestrutura', 'Docker · Kubernetes · AWS · Azure · Google Cloud · CI/CD'],
      ['Engenharia com IA', 'Desenvolvimento assistido por IA · Programação em parceria com IA · Planejamento de implementação · Melhoria e geração de testes'],
    ],
  },
} as const;
