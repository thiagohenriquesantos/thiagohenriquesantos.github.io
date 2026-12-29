import '../styles/architecture.css';
import { useEffect, useMemo, useState } from 'react';
import {
  architectureComponents, architectureFlows, architectureScenarios,
  type ArchitectureComponent, type ArchitectureScenario, type ComponentId, type FlowId, type Locale,
} from '../data/architecture';

interface ArchitectureVisualizerProps { locale: Locale }
const copy = {
  en: {
    diagram: 'Interactive architecture diagram', scenarios: 'Compare architecture styles', active: 'Active', inactive: 'Not in this scenario',
    selectHint: 'Choose a component to highlight its role and inspect details.', responsibilities: 'Responsibilities', communication: 'Communication flows',
    noFlows: 'No active flows.', complexity: 'Complexity', scalability: 'Scalability', reliability: 'Reliability', operations: 'Operational overhead', teams: 'Teams and development',
    play: 'Play request flow', pause: 'Pause request flow', reset: 'Reset request flow', playing: 'Request flow is playing', paused: 'Request flow is paused',
    request: 'Request flow demonstration', step: 'Step', selected: 'Selected component', serviceLayer: 'Application layer', dataLayer: 'Data layer',
  },
  pt: {
    diagram: 'Diagrama interativo de arquitetura', scenarios: 'Compare estilos de arquitetura', active: 'Ativo', inactive: 'Fora deste cenário',
    selectHint: 'Escolha um componente para destacar sua função e consultar detalhes.', responsibilities: 'Responsabilidades', communication: 'Fluxos de comunicação',
    noFlows: 'Nenhum fluxo ativo.', complexity: 'Complexidade', scalability: 'Escalabilidade', reliability: 'Confiabilidade', operations: 'Sobrecarga operacional', teams: 'Times e desenvolvimento',
    play: 'Reproduzir fluxo de requisição', pause: 'Pausar fluxo de requisição', reset: 'Reiniciar fluxo de requisição', playing: 'Fluxo de requisição em reprodução', paused: 'Fluxo de requisição pausado',
    request: 'Demonstração do fluxo de requisição', step: 'Etapa', selected: 'Componente selecionado', serviceLayer: 'Camada da aplicação', dataLayer: 'Camada de dados',
  },
} as const;

function getScenario(id: string): ArchitectureScenario {
  return architectureScenarios.find((scenario) => scenario.id === id) ?? architectureScenarios[0];
}

function ComponentButton({ component, locale, active, selected, backendTitle, backendSummary, onSelect }: {
  component: ArchitectureComponent; locale: Locale; active: boolean; selected: boolean; backendTitle: string; backendSummary: string; onSelect: (id: ComponentId) => void;
}) {
  const title = component.id === 'backend' ? backendTitle : component.title[locale];
  const summary = component.id === 'backend' ? backendSummary : component.summary[locale];
  const status = active ? copy[locale].active : copy[locale].inactive;
  return <button type="button" className={`architecture-node${active ? '' : ' is-inactive'}${selected ? ' is-selected' : ''}`} aria-pressed={selected}
    data-component={component.id} aria-label={`${title}. ${status}`} onClick={() => onSelect(component.id)}>
    <span className="architecture-node-label">{title}</span><span className="architecture-node-summary">{summary}</span>
    <span className="architecture-node-state">{status}</span>
  </button>;
}

function FlowConnector({ id, scenario, locale, flowing }: { id: FlowId; scenario: ArchitectureScenario; locale: Locale; flowing: boolean }) {
  const flow = architectureFlows.find((item) => item.id === id)!;
  const active = scenario.activeFlows.includes(id);
  return <div className={`architecture-connector connector-${id}${active ? ' is-active' : ''}${flowing ? ' is-flowing' : ''}`} aria-hidden="true">
    <span className="connector-arrow">→</span><span className="flow-packet" /><small>{flow.label[locale]}</small>
  </div>;
}

function FlowList({ scenario, locale, flowingId }: { scenario: ArchitectureScenario; locale: Locale; flowingId: FlowId | null }) {
  const t = copy[locale];
  const activeFlows = architectureFlows.filter((flow) => scenario.activeFlows.includes(flow.id));
  const titleFor = (id: ComponentId) => id === 'backend' ? scenario.backendTitle[locale] : architectureComponents.find((item) => item.id === id)!.title[locale];
  return <section className="architecture-flow-list" aria-labelledby="flow-list-title"><h3 id="flow-list-title">{t.communication}</h3>
    {activeFlows.length ? <ol>{activeFlows.map((flow) => <li key={flow.id} className={flow.id === flowingId ? 'is-flowing' : ''}>
      <span>{titleFor(flow.from)} <span aria-hidden="true">→</span> {titleFor(flow.to)}</span><small>{flow.label[locale]}</small>
    </li>)}</ol> : <p>{t.noFlows}</p>}
  </section>;
}

export default function ArchitectureVisualizer({ locale }: ArchitectureVisualizerProps) {
  const t = copy[locale];
  const [scenarioId, setScenarioId] = useState(architectureScenarios[0].id);
  const [selectedId, setSelectedId] = useState<ComponentId>('backend');
  const [playing, setPlaying] = useState(false);
  const [flowIndex, setFlowIndex] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const scenario = getScenario(scenarioId);
  const selectedComponent = useMemo(() => architectureComponents.find((component) => component.id === selectedId) ?? architectureComponents[0], [selectedId]);
  const selectedActive = scenario.activeComponents.includes(selectedComponent.id);
  const activeFlows = architectureFlows.filter((flow) => scenario.activeFlows.includes(flow.id));
  const flowingId = flowIndex >= 0 && activeFlows.length ? activeFlows[flowIndex % activeFlows.length].id : null;

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setFlowIndex((index) => (index + 1) % activeFlows.length), reducedMotion ? 2200 : 1100);
    return () => window.clearInterval(timer);
  }, [playing, activeFlows.length, reducedMotion]);
  useEffect(() => { setPlaying(false); setFlowIndex(-1); }, [scenarioId]);

  const select = (id: ComponentId) => setSelectedId(id);
  const component = (id: ComponentId) => {
    const item = architectureComponents.find((entry) => entry.id === id)!;
    return <ComponentButton key={id} component={item} locale={locale} active={scenario.activeComponents.includes(id)} selected={selectedId === id}
      backendTitle={scenario.backendTitle[locale]} backendSummary={scenario.backendSummary[locale]} onSelect={select} />;
  };
  const connector = (id: FlowId) => <FlowConnector key={id} id={id} scenario={scenario} locale={locale} flowing={id === flowingId} />;
  const start = () => { if (!activeFlows.length) return; setFlowIndex((index) => index < 0 ? 0 : index); setPlaying(true); };
  const reset = () => { setPlaying(false); setFlowIndex(-1); };

  return <div className="architecture-visualizer">
    <section className="scenario-picker" aria-labelledby="scenario-heading">
      <div><p className="eyebrow">{t.scenarios}</p><h2 id="scenario-heading">{t.scenarios}</h2></div>
      <div className="scenario-tabs" role="group" aria-labelledby="scenario-heading">{architectureScenarios.map((item) => <button key={item.id} type="button" className="scenario-tab"
        aria-pressed={scenario.id === item.id} onClick={() => setScenarioId(item.id)}>{item.title[locale]}</button>)}</div>
      <p className="scenario-summary">{scenario.summary[locale]}</p>
    </section>

    <section className="architecture-visual-section" aria-label={t.diagram}>
      <div className="architecture-map-heading"><div><p className="eyebrow">{scenario.title[locale]}</p><p>{scenario.summary[locale]}</p></div>
        <div className="flow-controls" role="group" aria-label={t.request}>
          {!playing ? <button type="button" onClick={start} aria-label={t.play} disabled={!activeFlows.length}><span aria-hidden="true">▶</span> {t.play}</button>
            : <button type="button" onClick={() => setPlaying(false)} aria-label={t.pause}><span aria-hidden="true">Ⅱ</span> {t.pause}</button>}
          <button type="button" onClick={reset} aria-label={t.reset}><span aria-hidden="true">↺</span> {t.reset}</button>
        </div>
      </div>
      <p className="visually-hidden" role="status" aria-live="polite">{playing ? t.playing : t.paused}{flowingId ? ` — ${t.step} ${activeFlows.findIndex((flow) => flow.id === flowingId) + 1}: ${activeFlows.find((flow) => flow.id === flowingId)?.label[locale]}` : ''}</p>
      <div className="architecture-desktop-map">
        <div className="map-layer-label frontend-layer">01 · {locale === 'en' ? 'CLIENT' : 'CLIENTE'}</div>
        <div className="map-layer-label service-layer">02 · {t.serviceLayer.toUpperCase()}</div><div className="map-layer-label data-layer">03 · {t.dataLayer.toUpperCase()}</div>
        {component('frontend')}{connector('frontend-gateway')}{component('gateway')}{connector('gateway-backend')}{component('backend')}{connector('backend-database')}{component('database')}{connector('backend-cache')}{connector('cache-database')}{component('cache')}
      </div>
      <div className="architecture-mobile-map">
        <div className="mobile-layer-label">01 · {locale === 'en' ? 'CLIENT' : 'CLIENTE'}</div>{component('frontend')}{connector('frontend-gateway')}
        <div className="mobile-layer-label">02 · {t.serviceLayer.toUpperCase()}</div>{component('gateway')}{connector('gateway-backend')}{component('backend')}
        <div className="mobile-layer-label">03 · {t.dataLayer.toUpperCase()}</div><div className="mobile-data-flows">{connector('backend-database')}{connector('backend-cache')}{connector('cache-database')}</div>
        <div className="mobile-data-nodes">{component('database')}{component('cache')}</div>
      </div>
    </section>

    <p className="architecture-selection-hint">{t.selectHint}</p>
    <div className="architecture-detail-grid">
      <section className="component-details" aria-live="polite" aria-labelledby="component-details-title"><p className="eyebrow">{t.selected}</p>
        <h2 id="component-details-title">{selectedId === 'backend' ? scenario.backendTitle[locale] : selectedComponent.title[locale]}</h2>
        <p>{selectedId === 'backend' ? scenario.backendSummary[locale] : selectedComponent.summary[locale]}</p>{!selectedActive && <p className="inactive-notice">{t.inactive}</p>}
        <h3>{t.responsibilities}</h3><ul>{selectedComponent.responsibilities.map((item) => <li key={item[locale]}>{item[locale]}</li>)}</ul>
      </section>
      <FlowList scenario={scenario} locale={locale} flowingId={flowingId} />
    </div>
    <section className="architecture-tradeoffs" aria-label={t.scenarios}>
      {(['complexity', 'scalability', 'reliability', 'operations', 'teams'] as const).map((key) => <article key={key}><p className="eyebrow">{t[key]}</p><p>{scenario.considerations[key][locale]}</p></article>)}
    </section>
  </div>;
}
