import { describe, expect, it } from 'vitest';
import {
  architectureComponents,
  architectureFlows,
  architectureScenarios,
  validateArchitectureData,
} from './architecture';

describe('architecture data', () => {
  it('has valid component and flow references for every scenario', () => {
    expect(validateArchitectureData()).toEqual([]);
  });

  it('covers all required architecture layers', () => {
    expect(architectureComponents.map((component) => component.id)).toEqual([
      'frontend', 'gateway', 'backend', 'database', 'cache',
    ]);
  });

  it('offers monolith, modular monolith, and microservices with localized trade-offs', () => {
    expect(architectureScenarios).toHaveLength(3);
    expect(architectureScenarios.map((scenario) => scenario.id)).toEqual(['monolith', 'modular-monolith', 'microservices']);
    expect(architectureScenarios.every((scenario) => scenario.considerations.complexity.en && scenario.considerations.teams.pt)).toBe(true);
    expect(architectureFlows.some((flow) => flow.from === 'cache' && flow.to === 'database')).toBe(true);
  });
});
