import { localizedKey, type StoryNodeDefinition } from '@clicker-game/engine';

// Prologue → cantrips → l'Ombre (arc à embranchement) → un arc par élément
// (feu, givre, pierre, orage) → croisée des éléments → runes → archimage →
// épilogue. Les nœuds sont ordonnés pour que les chaînes same-tick
// (storyNodeSeen / flagEquals posé plus haut) se résolvent dans l'ordre.
export const story: StoryNodeDefinition[] = [
  // — Prologue & acte des cantrips —
  {
    id: 'intro',
    body: localizedKey('game:story.intro.body'),
    triggerWhen: { kind: 'always' },
  },
  {
    id: 'firstReading',
    body: localizedKey('game:story.firstReading.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'mana', amount: 3 },
  },
  {
    id: 'dustMotes',
    body: localizedKey('game:story.dustMotes.body'),
    triggerWhen: { kind: 'actionClickedAtLeast', actionId: 'studyManuscript', times: 25 },
  },
  {
    id: 'cantripCast',
    body: localizedKey('game:story.cantripCast.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 1 },
  },
  {
    id: 'aldwinPortrait',
    body: localizedKey('game:story.aldwinPortrait.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'firstSpellCast', value: true },
        { kind: 'resourceAtLeast', resourceId: 'mana', amount: 15 },
      ],
    },
  },
  {
    id: 'elementsAwaken',
    body: localizedKey('game:story.elementsAwaken.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'cantripMastery' },
  },
  {
    id: 'catArrives',
    body: localizedKey('game:story.catArrives.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'catFamiliar' },
  },
  {
    id: 'catGratitude',
    body: localizedKey('game:story.catGratitude.body'),
    triggerWhen: { kind: 'flagEquals', key: 'catFriend', value: true },
  },

  // — L'Ombre : la quête shadowPact démarre le tick où shadeOffer devient
  // vrai (les quêtes sont évaluées avant l'histoire), donc shadowSeizes ne
  // peut se déclencher qu'après un véritable échec. —
  {
    id: 'shadeOffer',
    body: localizedKey('game:story.shadeOffer.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'cantripsMastered', value: true },
        { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 20 },
      ],
    },
  },
  {
    id: 'shadowRebuffed',
    body: localizedKey('game:story.shadowRebuffed.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'shadowPact' },
  },
  {
    id: 'shadowSeizes',
    body: localizedKey('game:story.shadowSeizes.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'storyNodeSeen', nodeId: 'shadeOffer' },
        { kind: 'not', cond: { kind: 'questActive', questId: 'shadowPact' } },
        { kind: 'not', cond: { kind: 'questCompleted', questId: 'shadowPact' } },
      ],
    },
    effects: [{ kind: 'setFlag', key: 'shadowMarked', value: true }],
  },
  {
    id: 'aldwinWarning',
    body: localizedKey('game:story.aldwinWarning.body'),
    triggerWhen: { kind: 'flagEquals', key: 'shadowMarked', value: true },
  },

  // — Arc du feu —
  {
    id: 'flamesIgnite',
    body: localizedKey('game:story.flamesIgnite.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'embers', amount: 1 },
  },
  {
    id: 'emberDance',
    body: localizedKey('game:story.emberDance.body'),
    triggerWhen: { kind: 'actionClickedAtLeast', actionId: 'summonFlame', times: 20 },
  },
  {
    id: 'flameMastery',
    body: localizedKey('game:story.flameMastery.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'flameTrial' },
  },
  {
    id: 'hearthWarms',
    body: localizedKey('game:story.hearthWarms.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'emberHeart' },
  },

  // — Arc du givre —
  {
    id: 'wavesEcho',
    body: localizedKey('game:story.wavesEcho.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 1 },
  },
  {
    id: 'frostPatterns',
    body: localizedKey('game:story.frostPatterns.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 12 },
  },
  {
    id: 'frostMastery',
    body: localizedKey('game:story.frostMastery.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'frostTrial' },
  },
  {
    id: 'lanternGlow',
    body: localizedKey('game:story.lanternGlow.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'glacialLantern' },
  },

  // — Arc de la pierre —
  {
    id: 'gardenCall',
    body: localizedKey('game:story.gardenCall.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'flameMaster', value: true },
        { kind: 'flagEquals', key: 'frostMaster', value: true },
      ],
    },
  },
  {
    id: 'stoneAwakens',
    body: localizedKey('game:story.stoneAwakens.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'tomeOfStone' },
  },
  {
    id: 'golemGift',
    body: localizedKey('game:story.golemGift.body'),
    triggerWhen: { kind: 'actionClickedAtLeast', actionId: 'shapeStone', times: 15 },
  },
  {
    id: 'stoneMastery',
    body: localizedKey('game:story.stoneMastery.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'stoneTrial' },
  },

  // — Arc de l'orage —
  {
    id: 'stormBrews',
    body: localizedKey('game:story.stormBrews.body'),
    triggerWhen: { kind: 'flagEquals', key: 'stoneMaster', value: true },
  },
  {
    id: 'stormAwakens',
    body: localizedKey('game:story.stormAwakens.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'tomeOfStorms' },
  },
  {
    id: 'lightningVeins',
    body: localizedKey('game:story.lightningVeins.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'stormSparks', amount: 12 },
  },
  {
    id: 'stormMastery',
    body: localizedKey('game:story.stormMastery.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'stormTrial' },
  },

  // — Croisée des éléments & runes —
  {
    id: 'elementalCrossroads',
    body: localizedKey('game:story.elementalCrossroads.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'elementalHarmony' },
  },
  {
    id: 'ancientWhispers',
    body: localizedKey('game:story.ancientWhispers.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'storyNodeSeen', nodeId: 'elementalCrossroads' },
        { kind: 'resourceAtLeast', resourceId: 'mana', amount: 30 },
      ],
    },
  },
  {
    id: 'mastersGhost',
    body: localizedKey('game:story.mastersGhost.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'runicEssence', amount: 5 },
  },
  {
    id: 'runeGlow',
    body: localizedKey('game:story.runeGlow.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'runicEssence', amount: 10 },
  },
  {
    id: 'runicTriumph',
    body: localizedKey('game:story.runicTriumph.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'runicAdept' },
  },
  {
    id: 'pathOfTheArchmage',
    body: localizedKey('game:story.pathOfTheArchmage.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'runicAdept', value: true },
        { kind: 'resourceAtLeast', resourceId: 'runicEssence', amount: 12 },
      ],
    },
  },
  {
    id: 'shadowBows',
    body: localizedKey('game:story.shadowBows.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'shadowResisted', value: true },
        { kind: 'storyNodeSeen', nodeId: 'pathOfTheArchmage' },
      ],
    },
  },
  {
    id: 'shadowFades',
    body: localizedKey('game:story.shadowFades.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'shadowMarked', value: true },
        { kind: 'storyNodeSeen', nodeId: 'pathOfTheArchmage' },
      ],
    },
  },

  // — Ascension & épilogue —
  {
    id: 'newDawn',
    body: localizedKey('game:story.newDawn.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'archmageAscension' },
  },
  {
    id: 'academyReborn',
    body: localizedKey('game:story.academyReborn.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'firstStudent' },
  },
  {
    id: 'worldTurns',
    body: localizedKey('game:story.worldTurns.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'academyFounded', value: true },
        { kind: 'resourceAtLeast', resourceId: 'mana', amount: 300 },
      ],
    },
  },
];
