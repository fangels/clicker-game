import { localizedKey, type UpgradeDefinition } from '@clicker-game/engine';

export const upgrades: UpgradeDefinition[] = [
  {
    id: 'cantripsTome',
    name: localizedKey('game:upgrade.cantripsTome.name'),
    description: localizedKey('game:upgrade.cantripsTome.description'),
    cost: [{ resourceId: 'mana', amount: 5 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'firstReading' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'mana', amount: 5 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'cantripsTome-mana',
          target: { kind: 'actionYield', actionId: 'studyManuscript', resourceId: 'mana' },
          op: 'add',
          value: 1,
          sourceId: 'cantripsTome',
        },
      },
    ],
  },
  {
    id: 'catFamiliar',
    name: localizedKey('game:upgrade.catFamiliar.name'),
    description: localizedKey('game:upgrade.catFamiliar.description'),
    cost: [{ resourceId: 'mana', amount: 30 }],
    visibleWhen: { kind: 'questCompleted', questId: 'cantripMastery' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'mana', amount: 30 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'catFamiliar-mana',
          target: { kind: 'tickRate', resourceId: 'mana' },
          op: 'add',
          value: 0.2,
          sourceId: 'catFamiliar',
        },
      },
    ],
  },
  {
    id: 'tomeOfFlames',
    name: localizedKey('game:upgrade.tomeOfFlames.name'),
    description: localizedKey('game:upgrade.tomeOfFlames.description'),
    cost: [{ resourceId: 'arcaneKnowledge', amount: 8 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'elementsAwaken' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'tomeOfFlames-cantrip',
          target: { kind: 'actionYield', actionId: 'castCantrip', resourceId: 'arcaneKnowledge' },
          op: 'add',
          value: 1,
          sourceId: 'tomeOfFlames',
        },
      },
    ],
  },
  {
    id: 'emberHeart',
    name: localizedKey('game:upgrade.emberHeart.name'),
    description: localizedKey('game:upgrade.emberHeart.description'),
    cost: [{ resourceId: 'embers', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'flamesIgnite' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'embers', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'emberHeart-tick',
          target: { kind: 'tickRate', resourceId: 'embers' },
          op: 'add',
          value: 0.03,
          sourceId: 'emberHeart',
        },
      },
    ],
  },
  {
    id: 'salamanderPact',
    name: localizedKey('game:upgrade.salamanderPact.name'),
    description: localizedKey('game:upgrade.salamanderPact.description'),
    cost: [{ resourceId: 'embers', amount: 8 }],
    repeatable: { max: 5 },
    visibleWhen: { kind: 'flagEquals', key: 'flameMaster', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'embers', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'salamanderPact-flame',
          target: { kind: 'actionYield', actionId: 'summonFlame', resourceId: 'embers' },
          op: 'add',
          value: 1,
          sourceId: 'salamanderPact',
        },
      },
    ],
  },
  {
    id: 'tomeOfTides',
    name: localizedKey('game:upgrade.tomeOfTides.name'),
    description: localizedKey('game:upgrade.tomeOfTides.description'),
    cost: [{ resourceId: 'arcaneKnowledge', amount: 8 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'elementsAwaken' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'tomeOfTides-study',
          target: { kind: 'actionYield', actionId: 'studyManuscript', resourceId: 'mana' },
          op: 'add',
          value: 1,
          sourceId: 'tomeOfTides',
        },
      },
    ],
  },
  {
    id: 'glacialLantern',
    name: localizedKey('game:upgrade.glacialLantern.name'),
    description: localizedKey('game:upgrade.glacialLantern.description'),
    cost: [{ resourceId: 'frostShards', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'wavesEcho' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'glacialLantern-tick',
          target: { kind: 'tickRate', resourceId: 'frostShards' },
          op: 'add',
          value: 0.03,
          sourceId: 'glacialLantern',
        },
      },
    ],
  },
  {
    id: 'ondineBlessing',
    name: localizedKey('game:upgrade.ondineBlessing.name'),
    description: localizedKey('game:upgrade.ondineBlessing.description'),
    cost: [{ resourceId: 'frostShards', amount: 8 }],
    repeatable: { max: 5 },
    visibleWhen: { kind: 'flagEquals', key: 'frostMaster', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'ondineBlessing-frost',
          target: { kind: 'actionYield', actionId: 'conjureFrost', resourceId: 'frostShards' },
          op: 'add',
          value: 1,
          sourceId: 'ondineBlessing',
        },
      },
    ],
  },
  {
    id: 'tomeOfStone',
    name: localizedKey('game:upgrade.tomeOfStone.name'),
    description: localizedKey('game:upgrade.tomeOfStone.description'),
    cost: [{ resourceId: 'arcaneKnowledge', amount: 30 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'gardenCall' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 30 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'tomeOfStone-cantrip',
          target: { kind: 'actionYield', actionId: 'castCantrip', resourceId: 'arcaneKnowledge' },
          op: 'add',
          value: 1,
          sourceId: 'tomeOfStone',
        },
      },
    ],
  },
  {
    id: 'livingGarden',
    name: localizedKey('game:upgrade.livingGarden.name'),
    description: localizedKey('game:upgrade.livingGarden.description'),
    cost: [{ resourceId: 'stoneCores', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'stoneAwakens' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'stoneCores', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'livingGarden-tick',
          target: { kind: 'tickRate', resourceId: 'stoneCores' },
          op: 'add',
          value: 0.02,
          sourceId: 'livingGarden',
        },
      },
    ],
  },
  {
    id: 'golemHands',
    name: localizedKey('game:upgrade.golemHands.name'),
    description: localizedKey('game:upgrade.golemHands.description'),
    cost: [{ resourceId: 'stoneCores', amount: 8 }],
    repeatable: { max: 5 },
    visibleWhen: { kind: 'flagEquals', key: 'stoneMaster', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'stoneCores', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'golemHands-stone',
          target: { kind: 'actionYield', actionId: 'shapeStone', resourceId: 'stoneCores' },
          op: 'add',
          value: 1,
          sourceId: 'golemHands',
        },
      },
    ],
  },
  {
    id: 'tomeOfStorms',
    name: localizedKey('game:upgrade.tomeOfStorms.name'),
    description: localizedKey('game:upgrade.tomeOfStorms.description'),
    cost: [
      { resourceId: 'arcaneKnowledge', amount: 30 },
      { resourceId: 'stoneCores', amount: 10 },
    ],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'stormBrews' },
    purchasableWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 30 },
        { kind: 'resourceAtLeast', resourceId: 'stoneCores', amount: 10 },
      ],
    },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'tomeOfStorms-study',
          target: { kind: 'actionYield', actionId: 'studyManuscript', resourceId: 'mana' },
          op: 'add',
          value: 2,
          sourceId: 'tomeOfStorms',
        },
      },
    ],
  },
  {
    id: 'stormRod',
    name: localizedKey('game:upgrade.stormRod.name'),
    description: localizedKey('game:upgrade.stormRod.description'),
    cost: [{ resourceId: 'stormSparks', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'stormAwakens' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'stormSparks', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'stormRod-tick',
          target: { kind: 'tickRate', resourceId: 'stormSparks' },
          op: 'add',
          value: 0.02,
          sourceId: 'stormRod',
        },
      },
    ],
  },
  {
    id: 'zephyrFavor',
    name: localizedKey('game:upgrade.zephyrFavor.name'),
    description: localizedKey('game:upgrade.zephyrFavor.description'),
    cost: [{ resourceId: 'stormSparks', amount: 8 }],
    repeatable: { max: 5 },
    visibleWhen: { kind: 'flagEquals', key: 'stormMaster', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'stormSparks', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'zephyrFavor-spark',
          target: { kind: 'actionYield', actionId: 'channelStorm', resourceId: 'stormSparks' },
          op: 'add',
          value: 1,
          sourceId: 'zephyrFavor',
        },
      },
    ],
  },
  {
    id: 'grimoireOfRunes',
    name: localizedKey('game:upgrade.grimoireOfRunes.name'),
    description: localizedKey('game:upgrade.grimoireOfRunes.description'),
    cost: [
      { resourceId: 'embers', amount: 5 },
      { resourceId: 'frostShards', amount: 5 },
      { resourceId: 'stoneCores', amount: 5 },
      { resourceId: 'stormSparks', amount: 5 },
    ],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'ancientWhispers' },
    purchasableWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'embers', amount: 5 },
        { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 5 },
        { kind: 'resourceAtLeast', resourceId: 'stoneCores', amount: 5 },
        { kind: 'resourceAtLeast', resourceId: 'stormSparks', amount: 5 },
      ],
    },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'grimoireOfRunes-flame',
          target: { kind: 'actionYield', actionId: 'summonFlame', resourceId: 'embers' },
          op: 'add',
          value: 1,
          sourceId: 'grimoireOfRunes',
        },
      },
      {
        kind: 'addModifier',
        modifier: {
          id: 'grimoireOfRunes-frost',
          target: { kind: 'actionYield', actionId: 'conjureFrost', resourceId: 'frostShards' },
          op: 'add',
          value: 1,
          sourceId: 'grimoireOfRunes',
        },
      },
      {
        kind: 'addModifier',
        modifier: {
          id: 'grimoireOfRunes-stone',
          target: { kind: 'actionYield', actionId: 'shapeStone', resourceId: 'stoneCores' },
          op: 'add',
          value: 1,
          sourceId: 'grimoireOfRunes',
        },
      },
      {
        kind: 'addModifier',
        modifier: {
          id: 'grimoireOfRunes-spark',
          target: { kind: 'actionYield', actionId: 'channelStorm', resourceId: 'stormSparks' },
          op: 'add',
          value: 1,
          sourceId: 'grimoireOfRunes',
        },
      },
    ],
  },
  {
    id: 'archmageCodex',
    name: localizedKey('game:upgrade.archmageCodex.name'),
    description: localizedKey('game:upgrade.archmageCodex.description'),
    cost: [{ resourceId: 'runicEssence', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'pathOfTheArchmage' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'runicEssence', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'archmageCodex-rune',
          target: { kind: 'actionYield', actionId: 'inscribeRune', resourceId: 'runicEssence' },
          op: 'add',
          value: 1,
          sourceId: 'archmageCodex',
        },
      },
    ],
  },
];
