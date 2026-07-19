import { describe, expect, it } from 'vitest';
import {
  clickAction,
  createInitialState,
  purchaseUpgrade,
  tick,
  type GameState,
} from '@clicker-game/engine';
import mageApprentice from '../game/index.js';

const amountOf = (state: GameState, resourceId: string): number =>
  state.resources[resourceId]?.toNumber() ?? 0;

const click = (state: GameState, actionId: string): GameState => {
  const r = clickAction(state, actionId, mageApprentice);
  expect(r.ok, `clicking ${actionId} should succeed`).toBe(true);
  return r.ok ? r.state : state;
};

// Chaque ressource se farme via une action ; grindTo remonte récursivement les
// coûts (ex. une étincelle d'orage exige savoir + cœur de pierre) pour que le
// test reste valide si l'équilibrage bouge. Les coûts sont listés « aval
// d'abord » : produire un coût listé plus tôt ne doit jamais consommer un
// coût listé après lui, sinon le grind du premier viderait le second.
const recipes: Record<string, { action: string; costs: [string, number][] }> = {
  mana: { action: 'studyManuscript', costs: [] },
  arcaneKnowledge: { action: 'castCantrip', costs: [['mana', 3]] },
  embers: { action: 'summonFlame', costs: [['arcaneKnowledge', 2]] },
  frostShards: { action: 'conjureFrost', costs: [['arcaneKnowledge', 2]] },
  stoneCores: { action: 'shapeStone', costs: [['arcaneKnowledge', 4]] },
  stormSparks: {
    action: 'channelStorm',
    costs: [
      ['stoneCores', 1],
      ['arcaneKnowledge', 3],
    ],
  },
  runicEssence: {
    action: 'inscribeRune',
    costs: [
      ['stormSparks', 1],
      ['stoneCores', 1],
      ['embers', 1],
      ['frostShards', 1],
    ],
  },
  wisdom: {
    action: 'transcribeKnowledge',
    costs: [
      ['runicEssence', 4],
      ['arcaneKnowledge', 8],
      ['mana', 15],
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

const buy = (state: GameState, upgradeId: string): GameState => {
  const def = mageApprentice.upgrades.find((u) => u.id === upgradeId);
  if (!def) throw new Error(`unknown upgrade ${upgradeId}`);
  for (let pass = 0; pass < 10; pass++) {
    const missing = def.cost.find((c) => amountOf(state, c.resourceId) < Number(c.amount));
    if (!missing) break;
    state = grindTo(state, missing.resourceId, Number(missing.amount));
  }
  const r = purchaseUpgrade(state, upgradeId, mageApprentice);
  expect(r.ok, `buying ${upgradeId} should succeed`).toBe(true);
  return r.ok ? r.state : state;
};

describe('mage-apprentice e2e (engine only)', () => {
  let state = createInitialState(mageApprentice);

  it('prologue — la tour, les cantrips, Grimault', () => {
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('intro');

    for (let i = 0; i < 5; i++) state = click(state, 'studyManuscript');
    expect(amountOf(state, 'mana')).toBe(5);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('firstReading');

    state = buy(state, 'cantripsTome');
    for (let i = 0; i < 10; i++) state = click(state, 'studyManuscript');
    for (let i = 0; i < 5; i++) state = click(state, 'castCantrip');
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('cantripCast');
    expect(state.quests.firstSpell).toBe('completed');
    expect(state.flags.firstSpellCast).toBe(true);
    expect(state.quests.cantripMastery).toBe('completed');
    expect(state.flags.cantripsMastered).toBe(true);
    expect(state.story.seen).toContain('elementsAwaken');

    // Callback du flag firstSpellCast + nœud d'ambiance lié au grind d'étude.
    state = grindTo(state, 'mana', 15);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('aldwinPortrait');
    state = grindTo(state, 'mana', 25);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('dustMotes');

    // Rituel à cooldown : un deuxième clic immédiat doit échouer.
    state = click(state, 'meditate');
    const again = clickAction(state, 'meditate', mageApprentice);
    expect(again.ok).toBe(false);

    // Premier revenu passif : Grimault veille sur le mana.
    state = buy(state, 'catFamiliar');
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('catArrives');
    const manaBefore = amountOf(state, 'mana');
    state = tick(state, 10_000, mageApprentice);
    expect(amountOf(state, 'mana')).toBeGreaterThanOrEqual(manaBefore + 1.9);
  });

  it("l'ombre propose un raccourci — et se fait éconduire", () => {
    state = grindTo(state, 'arcaneKnowledge', 25);
    state = grindTo(state, 'mana', 5); // ne jamais être exsangue tant que le savoir ≤ 30
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('shadeOffer');
    expect(state.quests.shadowPact).toBe('active');
    expect(state.story.seen).not.toContain('shadowSeizes');

    state = grindTo(state, 'arcaneKnowledge', 40);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.shadowPact).toBe('completed');
    expect(state.flags.shadowResisted).toBe(true);
    expect(state.story.seen).toContain('shadowRebuffed');

    // Quête secondaire du familier : constituer la réserve qui nourrit Grimault.
    state = grindTo(state, 'mana', 85);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.hungryCat).toBe('completed');
    expect(state.flags.catFriend).toBe(true);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('catGratitude');
  });

  it("acte du feu — Cendrelle et l'épreuve des braises", () => {
    state = buy(state, 'tomeOfFlames');
    state = grindTo(state, 'embers', 3);
    state = buy(state, 'tomeOfTides');
    state = grindTo(state, 'frostShards', 3);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('flamesIgnite');
    expect(state.story.seen).toContain('wavesEcho');
    expect(state.quests.elementalAttunement).toBe('completed');
    expect(state.flags.elementalist).toBe(true);

    state = tick(state, 100, mageApprentice);
    expect(state.quests.flameTrial).toBe('active');
    expect(state.quests.frostTrial).toBe('active');

    state = grindTo(state, 'embers', 15);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.flameTrial).toBe('completed');
    expect(state.flags.flameMaster).toBe(true);
    expect(state.story.seen).toContain('flameMastery');

    state = buy(state, 'emberHeart');
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('hearthWarms');
    const embersBefore = amountOf(state, 'embers');
    state = tick(state, 100_000, mageApprentice);
    expect(amountOf(state, 'embers')).toBeGreaterThanOrEqual(embersBefore + 2.9);

    // Upgrade répétable : deux pactes cumulés = +2 braises par invocation.
    state = buy(state, 'salamanderPact');
    state = buy(state, 'salamanderPact');
    expect(state.upgrades.salamanderPact).toBe(2);
    state = grindTo(state, 'arcaneKnowledge', 2);
    const beforeSummon = amountOf(state, 'embers');
    state = click(state, 'summonFlame');
    expect(amountOf(state, 'embers')).toBe(beforeSummon + 3);

    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('emberDance');
  });

  it("acte du givre — l'Ondine et l'épreuve des éclats", () => {
    state = grindTo(state, 'frostShards', 15);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.frostTrial).toBe('completed');
    expect(state.flags.frostMaster).toBe(true);
    expect(state.story.seen).toContain('frostMastery');
    expect(state.story.seen).toContain('frostPatterns');
    expect(state.story.seen).toContain('gardenCall'); // feu + givre maîtrisés

    state = buy(state, 'glacialLantern');
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('lanternGlow');
    const frostBefore = amountOf(state, 'frostShards');
    state = tick(state, 100_000, mageApprentice);
    expect(amountOf(state, 'frostShards')).toBeGreaterThanOrEqual(frostBefore + 2.9);

    state = buy(state, 'ondineBlessing');
    state = grindTo(state, 'arcaneKnowledge', 2);
    const beforeConjure = amountOf(state, 'frostShards');
    state = click(state, 'conjureFrost');
    expect(amountOf(state, 'frostShards')).toBe(beforeConjure + 2);
  });

  it("acte de la pierre — Tesson et le jardin suspendu", () => {
    state = buy(state, 'tomeOfStone');
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('stoneAwakens');
    state = tick(state, 100, mageApprentice);
    expect(state.quests.stoneTrial).toBe('active');

    state = grindTo(state, 'stoneCores', 15);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.stoneTrial).toBe('completed');
    expect(state.flags.stoneMaster).toBe(true);
    expect(state.story.seen).toContain('stoneMastery');
    expect(state.story.seen).toContain('golemGift');
    expect(state.story.seen).toContain('stormBrews'); // la pierre annonce l'orage

    state = buy(state, 'livingGarden');
    state = buy(state, 'golemHands');
    state = grindTo(state, 'arcaneKnowledge', 4);
    const beforeShape = amountOf(state, 'stoneCores');
    state = click(state, 'shapeStone');
    expect(amountOf(state, 'stoneCores')).toBe(beforeShape + 2);
  });

  it("acte de l'orage — Zéphyr et les étincelles", () => {
    state = buy(state, 'tomeOfStorms');
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('stormAwakens');
    state = tick(state, 100, mageApprentice);
    expect(state.quests.stormTrial).toBe('active');

    state = grindTo(state, 'stormSparks', 15);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.stormTrial).toBe('completed');
    expect(state.flags.stormMaster).toBe(true);
    expect(state.story.seen).toContain('stormMastery');
    expect(state.story.seen).toContain('lightningVeins');
    expect(state.quests.elementalHarmony).toBe('active'); // les 4 maîtrises réunies

    state = buy(state, 'stormRod');
    state = buy(state, 'zephyrFavor');
    state = grindTo(state, 'stoneCores', 1);
    state = grindTo(state, 'arcaneKnowledge', 3);
    const beforeChannel = amountOf(state, 'stormSparks');
    state = click(state, 'channelStorm');
    expect(amountOf(state, 'stormSparks')).toBe(beforeChannel + 2);
  });

  it('la croisée des éléments, puis les runes', () => {
    // Les quatre revenus passifs remplissent les réserves pendant l'attente.
    state = tick(state, 600_000, mageApprentice);
    expect(state.quests.elementalHarmony).toBe('completed');
    expect(state.flags.fourElements).toBe(true);
    expect(state.story.seen).toContain('elementalCrossroads');
    expect(state.story.seen).toContain('ancientWhispers');

    // Rituel de communion : gros gain, long cooldown.
    const sparksBefore = amountOf(state, 'stormSparks');
    state = click(state, 'elementalCommunion');
    expect(amountOf(state, 'stormSparks')).toBe(sparksBefore + 2);
    const communionAgain = clickAction(state, 'elementalCommunion', mageApprentice);
    expect(communionAgain.ok).toBe(false);

    state = buy(state, 'grimoireOfRunes');
    state = tick(state, 100, mageApprentice);
    expect(state.quests.runicAdept).toBe('active');

    state = grindTo(state, 'runicEssence', 8);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.runicAdept).toBe('completed');
    expect(state.flags.runicAdept).toBe(true);
    expect(state.story.seen).toContain('runicTriumph');
    expect(state.story.seen).toContain('mastersGhost');

    state = grindTo(state, 'runicEssence', 12);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('runeGlow');
    expect(state.story.seen).toContain('pathOfTheArchmage');
    expect(state.story.seen).toContain('shadowBows'); // callback : l'ombre éconduite s'incline
    expect(state.story.seen).not.toContain('shadowFades');
    expect(state.story.seen).not.toContain('shadowSeizes');

    state = buy(state, 'archmageCodex');
  });

  it("ascension, premier élève et épilogue", () => {
    state = grindTo(state, 'wisdom', 1);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.archmageAscension).toBe('completed');
    expect(state.flags.archmage).toBe(true);
    expect(state.story.seen).toContain('newDawn');

    state = tick(state, 100, mageApprentice);
    expect(state.quests.firstStudent).toBe('active');
    state = grindTo(state, 'wisdom', 3);
    state = tick(state, 100, mageApprentice);
    expect(state.quests.firstStudent).toBe('completed');
    expect(state.flags.academyFounded).toBe(true);
    expect(state.story.seen).toContain('academyReborn');

    state = grindTo(state, 'mana', 300);
    state = tick(state, 100, mageApprentice);
    expect(state.story.seen).toContain('worldTurns');

    // Toutes les quêtes sont accomplies ; seuls les 3 nœuds de la branche
    // d'échec de l'ombre restent non vus (39 - 3 = 36).
    for (const quest of mageApprentice.quests) {
      expect(state.quests[quest.id], `quest ${quest.id}`).toBe('completed');
    }
    expect(state.story.seen).toHaveLength(36);
  });
});

describe("mage-apprentice e2e — branche d'échec du pacte de l'ombre", () => {
  it("l'ombre saisit l'apprenti exsangue et le marque", () => {
    let state = createInitialState(mageApprentice);
    for (let i = 0; i < 5; i++) state = click(state, 'studyManuscript');
    state = tick(state, 100, mageApprentice);

    const r = purchaseUpgrade(state, 'cantripsTome', mageApprentice);
    expect(r.ok).toBe(true);
    if (r.ok) state = r.state;

    // 30 études (+2 mana) puis 20 cantrips : 20 savoirs, 0 mana → au tick
    // suivant la quête démarre ET échoue (exsangue avec un savoir ≤ 30).
    for (let i = 0; i < 30; i++) state = click(state, 'studyManuscript');
    for (let i = 0; i < 20; i++) state = click(state, 'castCantrip');
    expect(amountOf(state, 'mana')).toBe(0);
    expect(amountOf(state, 'arcaneKnowledge')).toBe(20);

    state = tick(state, 100, mageApprentice);
    expect(state.quests.shadowPact).toBe('failed');
    expect(state.story.seen).toContain('shadeOffer');
    expect(state.story.seen).toContain('shadowSeizes');
    expect(state.flags.shadowMarked).toBe(true);
    expect(state.story.seen).toContain('aldwinWarning'); // le portrait réagit à la marque
    expect(state.story.seen).not.toContain('shadowRebuffed');
    expect(state.flags.shadowResisted).toBeUndefined();
  });
});
