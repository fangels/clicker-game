import { localizedKey, type QuestDefinition } from '@clicker-game/engine';

export const quests: QuestDefinition[] = [
  {
    id: 'firstSpell',
    name: localizedKey('game:quest.firstSpell.name'),
    description: localizedKey('game:quest.firstSpell.description'),
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 1 },
    rewards: [{ kind: 'setFlag', key: 'firstSpellCast', value: true }],
  },
  {
    id: 'cantripMastery',
    name: localizedKey('game:quest.cantripMastery.name'),
    description: localizedKey('game:quest.cantripMastery.description'),
    startWhen: { kind: 'questCompleted', questId: 'firstSpell' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 5 },
    rewards: [{ kind: 'setFlag', key: 'cantripsMastered', value: true }],
  },
  {
    id: 'hungryCat',
    name: localizedKey('game:quest.hungryCat.name'),
    description: localizedKey('game:quest.hungryCat.description'),
    startWhen: { kind: 'upgradePurchased', upgradeId: 'catFamiliar' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'mana', amount: 80 },
    rewards: [
      { kind: 'setFlag', key: 'catFriend', value: true },
      { kind: 'gainResource', resourceId: 'arcaneKnowledge', amount: 5 },
    ],
  },
  {
    id: 'shadowPact',
    name: localizedKey('game:quest.shadowPact.name'),
    description: localizedKey('game:quest.shadowPact.description'),
    startWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'cantripsMastered', value: true },
        { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 20 },
      ],
    },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'arcaneKnowledge', amount: 40 },
    failWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtMost', resourceId: 'mana', amount: 1 },
        { kind: 'resourceAtMost', resourceId: 'arcaneKnowledge', amount: 30 },
      ],
    },
    rewards: [
      { kind: 'setFlag', key: 'shadowResisted', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 30 },
    ],
  },
  {
    id: 'elementalAttunement',
    name: localizedKey('game:quest.elementalAttunement.name'),
    description: localizedKey('game:quest.elementalAttunement.description'),
    startWhen: { kind: 'storyNodeSeen', nodeId: 'elementsAwaken' },
    completeWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'embers', amount: 3 },
        { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 3 },
      ],
    },
    rewards: [{ kind: 'setFlag', key: 'elementalist', value: true }],
  },
  {
    id: 'flameTrial',
    name: localizedKey('game:quest.flameTrial.name'),
    description: localizedKey('game:quest.flameTrial.description'),
    startWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'elementalist', value: true },
        { kind: 'storyNodeSeen', nodeId: 'flamesIgnite' },
      ],
    },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'embers', amount: 15 },
    rewards: [
      { kind: 'setFlag', key: 'flameMaster', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 20 },
    ],
  },
  {
    id: 'frostTrial',
    name: localizedKey('game:quest.frostTrial.name'),
    description: localizedKey('game:quest.frostTrial.description'),
    startWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'elementalist', value: true },
        { kind: 'storyNodeSeen', nodeId: 'wavesEcho' },
      ],
    },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 15 },
    rewards: [
      { kind: 'setFlag', key: 'frostMaster', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 20 },
    ],
  },
  {
    id: 'stoneTrial',
    name: localizedKey('game:quest.stoneTrial.name'),
    description: localizedKey('game:quest.stoneTrial.description'),
    startWhen: { kind: 'storyNodeSeen', nodeId: 'stoneAwakens' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'stoneCores', amount: 15 },
    rewards: [
      { kind: 'setFlag', key: 'stoneMaster', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 20 },
    ],
  },
  {
    id: 'stormTrial',
    name: localizedKey('game:quest.stormTrial.name'),
    description: localizedKey('game:quest.stormTrial.description'),
    startWhen: { kind: 'storyNodeSeen', nodeId: 'stormAwakens' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'stormSparks', amount: 15 },
    rewards: [
      { kind: 'setFlag', key: 'stormMaster', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 20 },
    ],
  },
  {
    id: 'elementalHarmony',
    name: localizedKey('game:quest.elementalHarmony.name'),
    description: localizedKey('game:quest.elementalHarmony.description'),
    startWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'flameMaster', value: true },
        { kind: 'flagEquals', key: 'frostMaster', value: true },
        { kind: 'flagEquals', key: 'stoneMaster', value: true },
        { kind: 'flagEquals', key: 'stormMaster', value: true },
      ],
    },
    completeWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'embers', amount: 10 },
        { kind: 'resourceAtLeast', resourceId: 'frostShards', amount: 10 },
        { kind: 'resourceAtLeast', resourceId: 'stoneCores', amount: 10 },
        { kind: 'resourceAtLeast', resourceId: 'stormSparks', amount: 10 },
      ],
    },
    rewards: [
      { kind: 'setFlag', key: 'fourElements', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 50 },
    ],
  },
  {
    id: 'runicAdept',
    name: localizedKey('game:quest.runicAdept.name'),
    description: localizedKey('game:quest.runicAdept.description'),
    startWhen: { kind: 'upgradePurchased', upgradeId: 'grimoireOfRunes' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'runicEssence', amount: 8 },
    rewards: [{ kind: 'setFlag', key: 'runicAdept', value: true }],
  },
  {
    id: 'archmageAscension',
    name: localizedKey('game:quest.archmageAscension.name'),
    description: localizedKey('game:quest.archmageAscension.description'),
    startWhen: { kind: 'upgradePurchased', upgradeId: 'archmageCodex' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'wisdom', amount: 1 },
    rewards: [{ kind: 'setFlag', key: 'archmage', value: true }],
  },
  {
    id: 'firstStudent',
    name: localizedKey('game:quest.firstStudent.name'),
    description: localizedKey('game:quest.firstStudent.description'),
    startWhen: { kind: 'flagEquals', key: 'archmage', value: true },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'wisdom', amount: 3 },
    rewards: [
      { kind: 'setFlag', key: 'academyFounded', value: true },
      { kind: 'gainResource', resourceId: 'mana', amount: 100 },
    ],
  },
];
