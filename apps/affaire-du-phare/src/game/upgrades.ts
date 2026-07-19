import { localizedKey, type UpgradeDefinition } from '@clicker-game/engine';

export const upgrades: UpgradeDefinition[] = [
  {
    id: 'carnetMoleskine',
    name: localizedKey('game:upgrade.carnetMoleskine.name'),
    description: localizedKey('game:upgrade.carnetMoleskine.description'),
    cost: [{ resourceId: 'observations', amount: 5 }],
    visibleWhen: { kind: 'flagEquals', key: 'caseAccepted', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'observations', amount: 5 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'carnetMoleskine-obs',
          target: { kind: 'actionYield', actionId: 'arpenterQuais', resourceId: 'observations' },
          op: 'add',
          value: 1,
          sourceId: 'carnetMoleskine',
        },
      },
    ],
  },
  {
    id: 'lampeTempete',
    name: localizedKey('game:upgrade.lampeTempete.name'),
    description: localizedKey('game:upgrade.lampeTempete.description'),
    cost: [{ resourceId: 'observations', amount: 20 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'premierEtrangete' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'observations', amount: 20 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'lampeTempete-obs',
          target: { kind: 'actionYield', actionId: 'arpenterQuais', resourceId: 'observations' },
          op: 'add',
          value: 1,
          sourceId: 'lampeTempete',
        },
      },
    ],
  },
  {
    id: 'bicyclette',
    name: localizedKey('game:upgrade.bicyclette.name'),
    description: localizedKey('game:upgrade.bicyclette.description'),
    cost: [{ resourceId: 'observations', amount: 45 }],
    visibleWhen: { kind: 'upgradePurchased', upgradeId: 'lampeTempete' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'observations', amount: 45 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'bicyclette-obs',
          target: { kind: 'actionYield', actionId: 'arpenterQuais', resourceId: 'observations' },
          op: 'add',
          value: 2,
          sourceId: 'bicyclette',
        },
      },
    ],
  },
  {
    id: 'loupe',
    name: localizedKey('game:upgrade.loupe.name'),
    description: localizedKey('game:upgrade.loupe.description'),
    cost: [{ resourceId: 'indices', amount: 6 }],
    repeatable: { max: 5 },
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'sceneDuPhare' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'indices', amount: 6 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'loupe-indices',
          target: { kind: 'actionYield', actionId: 'examinerIndice', resourceId: 'indices' },
          op: 'add',
          value: 1,
          sourceId: 'loupe',
        },
      },
    ],
  },
  {
    id: 'carteDuPort',
    name: localizedKey('game:upgrade.carteDuPort.name'),
    description: localizedKey('game:upgrade.carteDuPort.description'),
    cost: [{ resourceId: 'indices', amount: 8 }],
    visibleWhen: { kind: 'flagEquals', key: 'sceneExamined', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'indices', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'carteDuPort-indices',
          target: { kind: 'actionYield', actionId: 'examinerIndice', resourceId: 'indices' },
          op: 'add',
          value: 1,
          sourceId: 'carteDuPort',
        },
      },
    ],
  },
  {
    id: 'perrineInformatrice',
    name: localizedKey('game:upgrade.perrineInformatrice.name'),
    description: localizedKey('game:upgrade.perrineInformatrice.description'),
    cost: [{ resourceId: 'faveurs', amount: 10 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'voixDesQuais' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 10 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'perrine-obs',
          target: { kind: 'tickRate', resourceId: 'observations' },
          op: 'add',
          value: 0.2,
          sourceId: 'perrineInformatrice',
        },
      },
      {
        kind: 'addModifier',
        modifier: {
          id: 'perrine-faveurs',
          target: { kind: 'tickRate', resourceId: 'faveurs' },
          op: 'add',
          value: 0.05,
          sourceId: 'perrineInformatrice',
        },
      },
    ],
  },
  {
    id: 'machineEcrire',
    name: localizedKey('game:upgrade.machineEcrire.name'),
    description: localizedKey('game:upgrade.machineEcrire.description'),
    cost: [
      { resourceId: 'indices', amount: 15 },
      { resourceId: 'faveurs', amount: 5 },
    ],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'voixDesQuais' },
    purchasableWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'indices', amount: 15 },
        { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 5 },
      ],
    },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'machineEcrire-deductions',
          target: { kind: 'actionYield', actionId: 'recouper', resourceId: 'deductions' },
          op: 'add',
          value: 1,
          sourceId: 'machineEcrire',
        },
      },
    ],
  },
  {
    id: 'reseauDockers',
    name: localizedKey('game:upgrade.reseauDockers.name'),
    description: localizedKey('game:upgrade.reseauDockers.description'),
    cost: [{ resourceId: 'faveurs', amount: 8 }],
    repeatable: { max: 5 },
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'voixDesQuais' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 8 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'reseauDockers-tem',
          target: { kind: 'actionYield', actionId: 'interroger', resourceId: 'temoignages' },
          op: 'add',
          value: 1,
          sourceId: 'reseauDockers',
        },
      },
    ],
  },
  {
    id: 'veilleuseBureau',
    name: localizedKey('game:upgrade.veilleuseBureau.name'),
    description: localizedKey('game:upgrade.veilleuseBureau.description'),
    cost: [{ resourceId: 'indices', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'troisPortraits' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'indices', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'veilleuse-indices',
          target: { kind: 'tickRate', resourceId: 'indices' },
          op: 'add',
          value: 0.03,
          sourceId: 'veilleuseBureau',
        },
      },
    ],
  },
  {
    id: 'montreGousset',
    name: localizedKey('game:upgrade.montreGousset.name'),
    description: localizedKey('game:upgrade.montreGousset.description'),
    cost: [{ resourceId: 'temoignages', amount: 10 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'fennAlibi' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'temoignages', amount: 10 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'montreGousset-tem',
          target: { kind: 'actionYield', actionId: 'filature', resourceId: 'temoignages' },
          op: 'add',
          value: 1,
          sourceId: 'montreGousset',
        },
      },
    ],
  },
  {
    id: 'indicsDuPort',
    name: localizedKey('game:upgrade.indicsDuPort.name'),
    description: localizedKey('game:upgrade.indicsDuPort.description'),
    cost: [{ resourceId: 'faveurs', amount: 12 }],
    repeatable: { max: 3 },
    visibleWhen: { kind: 'flagEquals', key: 'suspectsIdentified', value: true },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'indicsDuPort-tem',
          target: { kind: 'tickRate', resourceId: 'temoignages' },
          op: 'add',
          value: 0.02,
          sourceId: 'indicsDuPort',
        },
      },
    ],
  },
  {
    id: 'archivesCapitainerie',
    name: localizedKey('game:upgrade.archivesCapitainerie.name'),
    description: localizedKey('game:upgrade.archivesCapitainerie.description'),
    cost: [
      { resourceId: 'faveurs', amount: 10 },
      { resourceId: 'deductions', amount: 10 },
    ],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'lanterneRouge' },
    purchasableWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 10 },
        { kind: 'resourceAtLeast', resourceId: 'deductions', amount: 10 },
      ],
    },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'archives-deductions',
          target: { kind: 'actionYield', actionId: 'recouper', resourceId: 'deductions' },
          op: 'add',
          value: 1,
          sourceId: 'archivesCapitainerie',
        },
      },
    ],
  },
  {
    id: 'manteauSombre',
    name: localizedKey('game:upgrade.manteauSombre.name'),
    description: localizedKey('game:upgrade.manteauSombre.description'),
    cost: [{ resourceId: 'faveurs', amount: 12 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'soupconsEveilles' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 12 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'manteauSombre-suspicion',
          target: { kind: 'tickRate', resourceId: 'suspicion' },
          op: 'add',
          value: -0.05,
          sourceId: 'manteauSombre',
        },
      },
    ],
  },
  {
    id: 'dossierComplet',
    name: localizedKey('game:upgrade.dossierComplet.name'),
    description: localizedKey('game:upgrade.dossierComplet.description'),
    cost: [{ resourceId: 'preuves', amount: 3 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'preuvePremiere' },
    purchasableWhen: { kind: 'resourceAtLeast', resourceId: 'preuves', amount: 3 },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'dossierComplet-preuves',
          target: { kind: 'actionYield', actionId: 'etablirPreuve', resourceId: 'preuves' },
          op: 'add',
          value: 1,
          sourceId: 'dossierComplet',
        },
      },
    ],
  },
];
