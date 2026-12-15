import { getScenario } from './scenarios.js';
import { decisions } from './decision.js';
import { DEFAULT_INPUTS, DEFAULT_WEIGHTS } from './scoring.js';
import { revealToy, revealImitation, inspectClaim } from './text-experiments.js';

export class IntelligenceSession {
  constructor() { this.reset(); }
  reset() {
    this.tab = 'reasoning'; this.selectScenario('environment');
    this.box = 'black'; this.inputs = [...DEFAULT_INPUTS]; this.rawWeights = [...DEFAULT_WEIGHTS];
    this.threshold = 60; this.cfIndex = 0;
    this.toyChoice = null; this.imitationChoice = null; this.claimChoice = null;
  }
  selectScenario(id) {
    getScenario(id); this.scenarioId = id; this.contexts = new Set(); this.decision = null; this.hypothesis = null;
  }
  revealContext(index) {
    if (!Number.isInteger(index) || !getScenario(this.scenarioId).contexts[index]) throw new RangeError('Contesto non previsto');
    this.contexts.add(index);
  }
  chooseDecision(choice) {
    if (!decisions.some(item => item.id === choice)) throw new RangeError('Decisione non prevista');
    this.decision = choice;
  }
  chooseHypothesis(index) {
    if (!Number.isInteger(index) || !getScenario(this.scenarioId).hypotheses[index]) throw new RangeError('Ipotesi non prevista');
    this.decision = 'hypothesis'; this.hypothesis = index;
  }
  chooseToy(choice) { revealToy(choice); this.toyChoice = choice; }
  chooseImitation(choice) { revealImitation(choice); this.imitationChoice = choice; }
  chooseClaim(index) { inspectClaim(index); this.claimChoice = index; }
}
