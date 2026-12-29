import { educationAndLanguages } from './experience';

export type ResumeLocale = 'en' | 'pt';

export const resumeCopy = {
  en: {
    title: 'Resume', description: 'Thiago Colman — Full Stack Software Engineer with 7+ years of professional software engineering experience across fintech, digital payments, document automation, and financial analytics. React, TypeScript, backend engineering, applied AI, communication, and technical ownership.', eyebrow: 'RESUME / 06',
    name: 'Thiago Colman', role: 'Full Stack Software Engineer', print: 'Print / Save as PDF',
    summaryLabel: 'Professional summary', summary: 'I turn complex problems into products that deliver meaningful value. I bring 7+ years of professional software engineering experience across frontend and backend engineering, with my strongest experience in React and TypeScript. My experience also spans Ruby on Rails, Sinatra, PHP, CodeIgniter, cloud integrations, data analytics, and AI applied to document workflows. I communicate technical decisions clearly and take ownership from problem discovery through delivery.',
    skills: 'Technical skills', experience: 'Professional experience', education: educationAndLanguages.en.educationHeading, languages: educationAndLanguages.en.languagesHeading,
    impact: 'Selected impact', impactDetails: 'Contributed to a redesign of advisor onboarding workflows that reduced registration time by approximately 80%.',
    selected: 'Selected projects', projectEscala: 'Native iOS application built with Swift, SwiftUI, and SwiftData.', projectLab: 'Reusable design-system components and Storybook project built with React and TypeScript.',
    categories: [
      ['Frontend · strongest experience', 'React · TypeScript · JavaScript'],
      ['Backend', 'Ruby on Rails · Sinatra · PHP · CodeIgniter · Node.js · Python'],
      ['Mobile', 'Swift · SwiftUI'],
      ['Data', 'PostgreSQL · Elasticsearch · Oracle Database'],
      ['Architecture', 'Microfrontends · REST APIs · System design · Legacy system integration'],
      ['Testing', 'Jest · Playwright · RSpec · Selenium · Cucumber · Capybara'],
      ['Infrastructure', 'Docker · Kubernetes · AWS · Azure · Google Cloud · CI/CD'],
      ['AI engineering', 'AI-assisted development · AI pair programming · Implementation planning · Test improvement and generation · AI document analysis integrations'],
    ],
  },
  pt: {
    title: 'Currículo', description: 'Thiago Colman — Engenheiro de Software Full Stack com mais de 7 anos de experiência profissional em engenharia de software em fintech, pagamentos digitais, automação de documentos e analytics financeiro. React, TypeScript, backend, IA aplicada, comunicação e responsabilidade técnica.', eyebrow: 'CURRÍCULO / 06',
    name: 'Thiago Colman', role: 'Engenheiro de Software Full Stack', print: 'Imprimir / Salvar como PDF',
    summaryLabel: 'Resumo profissional', summary: 'Transformo problemas complexos em produtos que geram valor real. Tenho mais de 7 anos de experiência profissional em engenharia de software frontend e backend, com maior experiência em React e TypeScript. Minha experiência também abrange Ruby on Rails, Sinatra, PHP, CodeIgniter, integrações em nuvem, analytics de dados e IA aplicada a fluxos de documentos. Comunico decisões técnicas com clareza e assumo responsabilidade desde a descoberta do problema até a entrega.',
    skills: 'Competências técnicas', experience: 'Experiência profissional', education: educationAndLanguages.pt.educationHeading, languages: educationAndLanguages.pt.languagesHeading,
    impact: 'Impacto em destaque', impactDetails: 'Contribuí para o redesenho do fluxo de cadastro de assessores, que reduziu o tempo de registro em aproximadamente 80%.',
    selected: 'Projetos selecionados', projectEscala: 'Aplicativo iOS nativo desenvolvido com Swift, SwiftUI e SwiftData.', projectLab: 'Componentes reutilizáveis de design system e projeto Storybook desenvolvidos com React e TypeScript.',
    categories: [
      ['Frontend · maior experiência', 'React · TypeScript · JavaScript'],
      ['Backend', 'Ruby on Rails · Sinatra · PHP · CodeIgniter · Node.js · Python'],
      ['Mobile', 'Swift · SwiftUI'],
      ['Dados', 'PostgreSQL · Elasticsearch · Oracle Database'],
      ['Arquitetura', 'Microfrontends · APIs REST · System design · Integração com sistemas legados'],
      ['Testes', 'Jest · Playwright · RSpec · Selenium · Cucumber · Capybara'],
      ['Infraestrutura', 'Docker · Kubernetes · AWS · Azure · Google Cloud · CI/CD'],
      ['Engenharia com IA', 'Desenvolvimento assistido por IA · Programação em parceria com IA · Planejamento de implementação · Melhoria e geração de testes · Integrações de análise de documentos com IA'],
    ],
  },
} as const;

export { educationAndLanguages };
