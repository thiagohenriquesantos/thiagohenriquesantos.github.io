export type Locale = 'en' | 'pt';
type LocalizedText = Record<Locale, string>;

export const componentIds = ['frontend', 'gateway', 'backend', 'database', 'cache'] as const;
export type ComponentId = (typeof componentIds)[number];
export const flowIds = ['frontend-gateway', 'gateway-backend', 'backend-database', 'backend-cache', 'cache-database'] as const;
export type FlowId = (typeof flowIds)[number];

export interface ArchitectureComponent {
  id: ComponentId;
  title: LocalizedText;
  summary: LocalizedText;
  responsibilities: LocalizedText[];
}
export interface ArchitectureFlow {
  id: FlowId;
  from: ComponentId;
  to: ComponentId;
  label: LocalizedText;
}
export interface ArchitectureScenario {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  activeComponents: ComponentId[];
  activeFlows: FlowId[];
  backendTitle: LocalizedText;
  backendSummary: LocalizedText;
  considerations: { complexity: LocalizedText; scalability: LocalizedText; reliability: LocalizedText; operations: LocalizedText; teams: LocalizedText };
}

export const architectureComponents: ArchitectureComponent[] = [
  { id: 'frontend', title: { en: 'Frontend', pt: 'Frontend' }, summary: { en: 'The browser interface a person uses.', pt: 'A interface no navegador usada por uma pessoa.' }, responsibilities: [
    { en: 'Renders screens and collects user input.', pt: 'Exibe telas e recebe as ações da pessoa usuária.' },
    { en: 'Sends requests over HTTPS and presents responses.', pt: 'Envia requisições por HTTPS e apresenta as respostas.' },
  ] },
  { id: 'gateway', title: { en: 'API gateway', pt: 'API gateway' }, summary: { en: 'The public API entry point that routes requests.', pt: 'O ponto de entrada público da API que encaminha requisições.' }, responsibilities: [
    { en: 'Routes requests to the application or the right service.', pt: 'Encaminha requisições à aplicação ou ao serviço adequado.' },
    { en: 'May centralize authentication, rate limits, and request policies.', pt: 'Pode centralizar autenticação, limites e políticas de requisição.' },
  ] },
  { id: 'backend', title: { en: 'Backend application', pt: 'Aplicação backend' }, summary: { en: 'Application code that applies business rules and coordinates data access.', pt: 'Código que aplica regras de negócio e coordena o acesso aos dados.' }, responsibilities: [
    { en: 'Validates requests and applies business rules.', pt: 'Valida requisições e aplica regras de negócio.' },
    { en: 'Coordinates reads and writes, then returns API responses.', pt: 'Coordena leituras e gravações e retorna respostas da API.' },
  ] },
  { id: 'database', title: { en: 'Database', pt: 'Banco de dados' }, summary: { en: 'Durable storage for the application’s source-of-truth records.', pt: 'Armazenamento persistente dos dados de referência da aplicação.' }, responsibilities: [
    { en: 'Stores records across application restarts.', pt: 'Armazena registros entre reinicializações da aplicação.' },
    { en: 'Enforces data constraints and supports transactions.', pt: 'Aplica restrições de dados e oferece suporte a transações.' },
  ] },
  { id: 'cache', title: { en: 'Cache', pt: 'Cache' }, summary: { en: 'Fast, temporary storage for data that can be reloaded.', pt: 'Armazenamento temporário rápido para dados que podem ser carregados novamente.' }, responsibilities: [
    { en: 'Can reduce repeated reads for frequently requested data.', pt: 'Pode reduzir leituras repetidas de dados consultados com frequência.' },
    { en: 'Requires expiration, invalidation, and fallback decisions.', pt: 'Exige decisões de expiração, invalidação e fallback.' },
  ] },
];

export const architectureFlows: ArchitectureFlow[] = [
  { id: 'frontend-gateway', from: 'frontend', to: 'gateway', label: { en: 'HTTPS request / response', pt: 'Requisição / resposta HTTPS' } },
  { id: 'gateway-backend', from: 'gateway', to: 'backend', label: { en: 'Route to application', pt: 'Rota para a aplicação' } },
  { id: 'backend-database', from: 'backend', to: 'database', label: { en: 'Read / write', pt: 'Leitura / gravação' } },
  { id: 'backend-cache', from: 'backend', to: 'cache', label: { en: 'Cache lookup', pt: 'Consulta ao cache' } },
  { id: 'cache-database', from: 'cache', to: 'database', label: { en: 'Miss / refresh', pt: 'Falha / atualização' } },
];

const considerations = (
  complexity: LocalizedText, scalability: LocalizedText, reliability: LocalizedText, operations: LocalizedText, teams: LocalizedText,
) => ({ complexity, scalability, reliability, operations, teams });

export const architectureScenarios: ArchitectureScenario[] = [
  {
    id: 'monolith', title: { en: 'Monolith', pt: 'Monólito' }, backendTitle: { en: 'Monolithic application', pt: 'Aplicação monolítica' },
    backendSummary: { en: 'One deployable application contains the business rules and data access.', pt: 'Uma única aplicação implantável reúne as regras de negócio e o acesso aos dados.' },
    summary: { en: 'One deployable backend contains the application and its business rules.', pt: 'Um backend implantável reúne a aplicação e suas regras de negócio.' },
    activeComponents: ['frontend', 'gateway', 'backend', 'database'], activeFlows: ['frontend-gateway', 'gateway-backend', 'backend-database'],
    considerations: considerations(
      { en: 'Low structural overhead; modules can become tightly coupled without boundaries.', pt: 'Pouca sobrecarga estrutural; os módulos podem ficar muito acoplados sem limites claros.' },
      { en: 'Scale the whole application, even when only one area needs capacity.', pt: 'Escale a aplicação inteira, mesmo quando só uma área precisa de capacidade.' },
      { en: 'A process failure can affect the whole application; fewer network hops simplify diagnosis.', pt: 'Uma falha no processo pode afetar toda a aplicação; menos saltos de rede simplificam o diagnóstico.' },
      { en: 'One deployable and a shared database are often simpler to operate.', pt: 'Um único artefato implantável e um banco compartilhado costumam ser mais simples de operar.' },
      { en: 'A strong fit for a small team that benefits from a shared codebase and straightforward delivery.', pt: 'Pode funcionar bem para um time pequeno que se beneficia de uma base de código e entrega compartilhadas.' },
    ),
  },
  {
    id: 'modular-monolith', title: { en: 'Modular monolith', pt: 'Monólito modular' }, backendTitle: { en: 'Modules in one application', pt: 'Módulos em uma aplicação' },
    backendSummary: { en: 'Explicitly bounded modules run together in one deployable application.', pt: 'Módulos com limites explícitos rodam juntos em uma única aplicação implantável.' },
    summary: { en: 'One deployable application with explicit internal module boundaries.', pt: 'Uma aplicação implantável com limites explícitos entre módulos internos.' },
    activeComponents: ['frontend', 'gateway', 'backend', 'database'], activeFlows: ['frontend-gateway', 'gateway-backend', 'backend-database'],
    considerations: considerations(
      { en: 'Requires deliberate module APIs and dependency rules, while avoiding distributed boundaries.', pt: 'Exige APIs de módulo e regras de dependência deliberadas, sem criar limites distribuídos.' },
      { en: 'Scale the application as one unit; module boundaries can guide later extraction if evidence supports it.', pt: 'Escale a aplicação como uma unidade; os módulos podem orientar extrações futuras quando houver evidências.' },
      { en: 'In-process calls avoid network failure modes; a shared process can still widen the impact of a failure.', pt: 'Chamadas no mesmo processo evitam falhas de rede; um processo compartilhado ainda pode ampliar o impacto de uma falha.' },
      { en: 'Usually retains a single deployment pipeline and runtime footprint.', pt: 'Em geral mantém um pipeline de implantação e uma estrutura operacional únicos.' },
      { en: 'Teams can own clear modules while coordinating releases and shared data changes.', pt: 'Times podem cuidar de módulos claros enquanto coordenam versões e mudanças em dados compartilhados.' },
    ),
  },
  {
    id: 'microservices', title: { en: 'Microservices', pt: 'Microsserviços' }, backendTitle: { en: 'Backend services', pt: 'Serviços backend' },
    backendSummary: { en: 'Separately deployable services own focused capabilities and communicate over the network.', pt: 'Serviços implantáveis separadamente cuidam de capacidades específicas e se comunicam pela rede.' },
    summary: { en: 'Backend capabilities run as separately deployable services with network communication.', pt: 'Capacidades do backend rodam como serviços implantáveis separadamente e se comunicam pela rede.' },
    activeComponents: ['frontend', 'gateway', 'backend', 'database'], activeFlows: ['frontend-gateway', 'gateway-backend', 'backend-database'],
    considerations: considerations(
      { en: 'Distributed boundaries add contracts, network behavior, and data ownership decisions.', pt: 'Limites distribuídos adicionam contratos, comportamento de rede e decisões sobre propriedade dos dados.' },
      { en: 'Services can scale independently when workloads and boundaries justify the extra coordination.', pt: 'Serviços podem escalar de forma independente quando cargas e limites justificam a coordenação extra.' },
      { en: 'Isolation can limit some failures, while network calls and partial outages create new failure modes.', pt: 'O isolamento pode limitar algumas falhas; chamadas de rede e indisponibilidades parciais criam novos modos de falha.' },
      { en: 'Requires mature deployment, observability, security, and service operations.', pt: 'Exige maturidade em implantação, observabilidade, segurança e operação de serviços.' },
      { en: 'Independent teams can own services, but coordination shifts to APIs, data, and cross-service changes.', pt: 'Times independentes podem cuidar de serviços, mas a coordenação passa para APIs, dados e mudanças entre serviços.' },
    ),
  },
];

export function validateArchitectureData(): string[] {
  const errors: string[] = [];
  for (const flow of architectureFlows) {
    if (!componentIds.includes(flow.from) || !componentIds.includes(flow.to)) errors.push(`Flow ${flow.id} references an unknown component.`);
  }
  for (const scenario of architectureScenarios) {
    for (const id of scenario.activeFlows) {
      const flow = architectureFlows.find((item) => item.id === id);
      if (!flow || !scenario.activeComponents.includes(flow.from) || !scenario.activeComponents.includes(flow.to)) errors.push(`Scenario ${scenario.id} has invalid flow ${id}.`);
    }
  }
  return errors;
}
