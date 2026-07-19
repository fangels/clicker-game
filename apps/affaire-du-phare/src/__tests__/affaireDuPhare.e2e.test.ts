import { describe, expect, it } from 'vitest';
import {
  canClickAction,
  clickAction,
  createInitialState,
  purchaseUpgrade,
  tick,
  type GameState,
} from '@clicker-game/engine';
import affaireDuPhare from '../game/index.js';

const amountOf = (state: GameState, resourceId: string): number =>
  state.resources[resourceId]?.toNumber() ?? 0;

const click = (state: GameState, actionId: string): GameState => {
  const r = clickAction(state, actionId, affaireDuPhare);
  expect(r.ok, `clicking ${actionId} should succeed`).toBe(true);
  return r.ok ? r.state : state;
};

// Coûts listés « aval d'abord » : produire un coût listé plus tôt ne doit
// jamais consommer un coût listé après lui (cf. le même helper côté
// mage-apprentice).
const recipes: Record<string, { action: string; costs: [string, number][] }> = {
  observations: { action: 'arpenterQuais', costs: [] },
  indices: { action: 'examinerIndice', costs: [['observations', 3]] },
  temoignages: { action: 'interroger', costs: [['indices', 2]] },
  deductions: {
    action: 'recouper',
    costs: [
      ['temoignages', 1],
      ['indices', 2],
    ],
  },
  preuves: {
    action: 'etablirPreuve',
    costs: [
      ['deductions', 4],
      ['temoignages', 2],
    ],
  },
};

const grindTo = (
  state: GameState,
  resourceId: string,
  target: number,
  guard = { clicks: 0 },
): GameState => {
  while (amountOf(state, resourceId) < target) {
    if (++guard.clicks > 50000) throw new Error(`grind loop exceeded for ${resourceId}`);
    const recipe = recipes[resourceId];
    if (!recipe) throw new Error(`no grind recipe for ${resourceId}`);
    for (const [costId, costAmount] of recipe.costs) {
      state = grindTo(state, costId, costAmount, guard);
    }
    state = click(state, recipe.action);
  }
  return state;
};

// Les faveurs viennent d'une action à cooldown : on avance le temps entre
// deux services. N'utiliser qu'avant l'armement du compteur de suspicion.
const favorsTo = (state: GameState, target: number): GameState => {
  for (let i = 0; i < 200 && amountOf(state, 'faveurs') < target; i++) {
    state = click(state, 'rendreService');
    state = tick(state, 45_000, affaireDuPhare);
  }
  expect(amountOf(state, 'faveurs')).toBeGreaterThanOrEqual(target);
  return state;
};

const tickUntil = (state: GameState, resourceId: string, target: number): GameState => {
  for (let i = 0; i < 100 && amountOf(state, resourceId) < target; i++) {
    state = tick(state, 100_000, affaireDuPhare);
  }
  expect(amountOf(state, resourceId)).toBeGreaterThanOrEqual(target);
  return state;
};

const buy = (state: GameState, upgradeId: string): GameState => {
  const def = affaireDuPhare.upgrades.find((u) => u.id === upgradeId);
  if (!def) throw new Error(`unknown upgrade ${upgradeId}`);
  for (let pass = 0; pass < 10; pass++) {
    const missing = def.cost.find((c) => amountOf(state, c.resourceId) < Number(c.amount));
    if (!missing) break;
    state =
      missing.resourceId === 'faveurs'
        ? favorsTo(state, Number(missing.amount))
        : grindTo(state, missing.resourceId, Number(missing.amount));
  }
  const r = purchaseUpgrade(state, upgradeId, affaireDuPhare);
  expect(r.ok, `buying ${upgradeId} should succeed`).toBe(true);
  return r.ok ? r.state : state;
};

// Prologue + acte 1 + acte 2 jusqu'aux trois portraits (accusations visibles).
const openCase = (): GameState => {
  let state = createInitialState(affaireDuPhare);
  state = tick(state, 100, affaireDuPhare);
  state = grindTo(state, 'observations', 5);
  state = tick(state, 100, affaireDuPhare);
  state = buy(state, 'carnetMoleskine');
  state = grindTo(state, 'indices', 5);
  state = tick(state, 100, affaireDuPhare);
  state = buy(state, 'lampeTempete');
  state = buy(state, 'carteDuPort');
  state = grindTo(state, 'temoignages', 5);
  state = tick(state, 100, affaireDuPhare);
  state = grindTo(state, 'deductions', 8);
  state = tick(state, 100, affaireDuPhare);
  expect(state.story.seen).toContain('troisPortraits');
  return state;
};

// Actes 2-3 : faveurs, quêtes annexes, puis armement du compteur de suspicion.
const investigate = (state: GameState): GameState => {
  state = buy(state, 'loupe');
  state = buy(state, 'loupe');
  expect(state.upgrades.loupe).toBe(2);

  state = favorsTo(state, 10);
  state = buy(state, 'perrineInformatrice');
  state = tick(state, 100, affaireDuPhare);
  expect(state.story.seen).toContain('rencontrePerrine');
  expect(state.story.seen).toContain('goelandBorgne');

  state = buy(state, 'machineEcrire');
  state = favorsTo(state, 15);
  state = tick(state, 100, affaireDuPhare);
  expect(state.quests.autopsieCache).toBe('completed');
  expect(state.flags.autopsyRevealed).toBe(true);

  state = favorsTo(state, 25);
  state = tick(state, 100, affaireDuPhare);
  expect(state.quests.gaminDesQuais).toBe('completed');
  expect(state.flags.perrineTrust).toBe(true);
  state = tick(state, 100, affaireDuPhare);
  expect(state.story.seen).toContain('perrineConfiance');

  state = grindTo(state, 'indices', 30);
  state = tick(state, 100, affaireDuPhare);
  expect(state.quests.retrouverLesLettres).toBe('completed');
  expect(state.story.seen).toContain('veuveLettres');

  state = grindTo(state, 'deductions', 15);
  state = tick(state, 100, affaireDuPhare);
  expect(state.story.seen).toContain('vasseurEnveloppe');
  expect(state.story.seen).toContain('lanterneRouge');

  state = grindTo(state, 'observations', 5);
  state = click(state, 'filature');
  state = tick(state, 60_000, affaireDuPhare);
  state = grindTo(state, 'observations', 5);
  state = click(state, 'filature');
  state = tick(state, 100, affaireDuPhare);
  expect(state.quests.carnetDElias).toBe('completed');
  expect(state.story.seen).toContain('fennAlibi');
  expect(state.story.seen).toContain('journalDElias');
  expect(state.story.seen).toContain('soupconsEveilles');
  expect(state.quests.ombreDuCoupable).toBe('active');
  return state;
};

describe('affaire-du-phare e2e — la bonne fin', () => {
  let state: GameState;

  it("prologue et actes 1-2 — de la lettre aux trois portraits", () => {
    state = openCase();
    expect(state.quests.lettreDeSoeur).toBe('completed');
    expect(state.quests.premiersIndices).toBe('completed');
    expect(state.quests.voixDuPort).toBe('completed');
    expect(state.quests.troisSuspects).toBe('completed');
    expect(state.story.seen).toContain('lettreRosalie');
    expect(state.story.seen).toContain('premierEtrangete');
    expect(state.story.seen).toContain('sceneDuPhare');
    expect(state.story.seen).toContain('voixDesQuais');
    // Les raccourcis funestes sont désormais à portée de clic.
    expect(canClickAction('accuserVeuve', state, affaireDuPhare).visible).toBe(true);
    expect(canClickAction('accuserFenn', state, affaireDuPhare).visible).toBe(true);
  });

  it('actes 2-3 — annexes, autopsie, carnet du gardien : le compteur s’arme', () => {
    state = investigate(state);
    expect(amountOf(state, 'suspicion')).toBeLessThan(1);
  });

  it('acte 3 — la suspicion monte, le manteau de brume la freine', () => {
    state = tick(state, 100_000, affaireDuPhare);
    expect(amountOf(state, 'suspicion')).toBeGreaterThanOrEqual(7.9);
    expect(amountOf(state, 'suspicion')).toBeLessThanOrEqual(8.5);

    state = buy(state, 'manteauSombre');
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('manteauNuit');
    const before = amountOf(state, 'suspicion');
    state = tick(state, 100_000, affaireDuPhare);
    expect(amountOf(state, 'suspicion')).toBeGreaterThanOrEqual(before + 2.9);
    expect(amountOf(state, 'suspicion')).toBeLessThanOrEqual(before + 3.5);

    state = tickUntil(state, 'suspicion', 30);
    expect(state.story.seen).toContain('ombresAuxTrousses');
    state = tickUntil(state, 'suspicion', 60);
    expect(state.story.seen).toContain('mureeDuSilence');
  });

  it('acte 3 — cinq preuves avant que l’oiseau ne s’envole', () => {
    state = grindTo(state, 'preuves', 1);
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('preuvePremiere');

    state = grindTo(state, 'preuves', 3);
    state = buy(state, 'dossierComplet');
    state = grindTo(state, 'preuves', 5);
    state = tick(state, 100, affaireDuPhare);
    expect(state.quests.ombreDuCoupable).toBe('completed');
    expect(state.flags.dossierSolide).toBe(true);
    expect(state.story.seen).toContain('filDeLaVerite');
    expect(amountOf(state, 'suspicion')).toBeLessThan(100);
  });

  it('le verdict — Bréhat confondu, le phare rallumé', () => {
    state = tick(state, 100, affaireDuPhare);
    const can = canClickAction('accuserBrehat', state, affaireDuPhare);
    expect(can.visible).toBe(true);
    expect(can.enabled).toBe(true);
    state = click(state, 'accuserBrehat');
    state = tick(state, 100, affaireDuPhare);
    expect(state.quests.verdict).toBe('completed');
    expect(state.flags.justiceServed).toBe(true);
    expect(state.story.seen).toContain('finVerite');
    expect(state.story.seen).not.toContain('finVeuve');
    expect(state.story.seen).not.toContain('finFenn');
    expect(state.story.seen).not.toContain('finVasseur');
    expect(state.story.seen).not.toContain('finFuite');

    // L'affaire close, les outils d'enquête sont gelés…
    expect(clickAction(state, 'examinerIndice', affaireDuPhare).ok).toBe(false);
    expect(canClickAction('accuserVeuve', state, affaireDuPhare).visible).toBe(false);
    // …mais on peut encore arpenter les quais jusqu'à l'épilogue.
    for (let i = 0; i < 60; i++) state = click(state, 'arpenterQuais');
    state = grindTo(state, 'observations', 200);
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('brumeMatinale');
    expect(state.story.seen).toContain('phareRallume');

    for (const quest of affaireDuPhare.quests) {
      expect(state.quests[quest.id], `quest ${quest.id}`).toBe('completed');
    }
    // 30 nœuds − les 4 mauvaises fins jamais vues.
    expect(state.story.seen).toHaveLength(26);
  });
});

describe('affaire-du-phare e2e — les quatre mauvaises fins', () => {
  it("fin 1 : accuser la veuve fait échouer l'enquête en cours", () => {
    let state = investigate(openCase());
    state = click(state, 'accuserVeuve');
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('finVeuve');
    expect(state.flags.caseOver).toBe(true);
    expect(state.quests.ombreDuCoupable).toBe('failed');
    expect(state.story.seen).not.toContain('finVerite');
    expect(clickAction(state, 'recouper', affaireDuPhare).ok).toBe(false);
    expect(canClickAction('accuserFenn', state, affaireDuPhare).visible).toBe(false);
  });

  it('fin 2 : accuser Fenn, même tôt, clôt l’affaire dans l’émeute', () => {
    let state = openCase();
    state = click(state, 'accuserFenn');
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('finFenn');
    expect(state.flags.caseOver).toBe(true);
    expect(state.story.seen).not.toContain('finVeuve');
    expect(clickAction(state, 'examinerIndice', affaireDuPhare).ok).toBe(false);
  });

  it("fin 3 : l'enveloppe de Vasseur achète le classement de l'affaire", () => {
    let state = openCase();
    state = grindTo(state, 'deductions', 12);
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('vasseurEnveloppe');
    const favBefore = amountOf(state, 'faveurs');
    state = click(state, 'accepterPotDeVin');
    expect(amountOf(state, 'faveurs')).toBe(favBefore + 100);
    state = tick(state, 100, affaireDuPhare);
    expect(state.story.seen).toContain('finVasseur');
    expect(state.flags.bribeTaken).toBe(true);
    expect(state.flags.caseOver).toBe(true);
  });

  it('fin 4 : à 100 de suspicion, Bréhat prend le large', () => {
    let state = investigate(openCase());
    state = tick(state, 1_300_000, affaireDuPhare);
    expect(amountOf(state, 'suspicion')).toBe(100); // plafonnée par max
    expect(state.quests.ombreDuCoupable).toBe('failed');
    expect(state.story.seen).toContain('finFuite');
    expect(state.flags.caseOver).toBe(true);
    expect(state.story.seen).not.toContain('finVerite');
    expect(clickAction(state, 'etablirPreuve', affaireDuPhare).ok).toBe(false);
  });
});
