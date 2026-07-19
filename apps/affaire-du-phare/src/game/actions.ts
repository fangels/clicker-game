import { localizedKey, type ActionDefinition } from '@clicker-game/engine';
import type { Condition } from '@clicker-game/engine';

// Tant que l'affaire n'est pas close (bonne ou mauvaise fin), caseOver est
// absent : l'enquête est ouverte. Chaque fin pose caseOver=true et gèle les
// outils d'enquête ; seuls arpenter les quais et rendre service subsistent.
const caseOpen: Condition = {
  kind: 'not',
  cond: { kind: 'flagEquals', key: 'caseOver', value: true },
};

export const actions: ActionDefinition[] = [
  {
    id: 'arpenterQuais',
    label: localizedKey('game:action.arpenterQuais.label'),
    description: localizedKey('game:action.arpenterQuais.description'),
    yield: [{ resourceId: 'observations', amount: 1 }],
  },
  {
    id: 'examinerIndice',
    label: localizedKey('game:action.examinerIndice.label'),
    description: localizedKey('game:action.examinerIndice.description'),
    cost: [{ resourceId: 'observations', amount: 3 }],
    yield: [{ resourceId: 'indices', amount: 1 }],
    visibleWhen: { kind: 'upgradePurchased', upgradeId: 'carnetMoleskine' },
    enabledWhen: {
      kind: 'and',
      all: [{ kind: 'resourceAtLeast', resourceId: 'observations', amount: 3 }, caseOpen],
    },
  },
  {
    id: 'interroger',
    label: localizedKey('game:action.interroger.label'),
    description: localizedKey('game:action.interroger.description'),
    cost: [{ resourceId: 'indices', amount: 2 }],
    yield: [{ resourceId: 'temoignages', amount: 1 }],
    visibleWhen: { kind: 'upgradePurchased', upgradeId: 'carteDuPort' },
    enabledWhen: {
      kind: 'and',
      all: [{ kind: 'resourceAtLeast', resourceId: 'indices', amount: 2 }, caseOpen],
    },
  },
  {
    id: 'recouper',
    label: localizedKey('game:action.recouper.label'),
    description: localizedKey('game:action.recouper.description'),
    cost: [
      { resourceId: 'indices', amount: 2 },
      { resourceId: 'temoignages', amount: 1 },
    ],
    yield: [{ resourceId: 'deductions', amount: 1 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'voixDesQuais' },
    enabledWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'indices', amount: 2 },
        { kind: 'resourceAtLeast', resourceId: 'temoignages', amount: 1 },
        caseOpen,
      ],
    },
  },
  {
    id: 'filature',
    label: localizedKey('game:action.filature.label'),
    description: localizedKey('game:action.filature.description'),
    cooldownMs: 60000,
    cost: [{ resourceId: 'observations', amount: 5 }],
    yield: [
      { resourceId: 'temoignages', amount: 2 },
      { resourceId: 'indices', amount: 1 },
    ],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'troisPortraits' },
    enabledWhen: {
      kind: 'and',
      all: [{ kind: 'resourceAtLeast', resourceId: 'observations', amount: 5 }, caseOpen],
    },
  },
  {
    id: 'etablirPreuve',
    label: localizedKey('game:action.etablirPreuve.label'),
    description: localizedKey('game:action.etablirPreuve.description'),
    cost: [
      { resourceId: 'deductions', amount: 4 },
      { resourceId: 'temoignages', amount: 2 },
    ],
    yield: [{ resourceId: 'preuves', amount: 1 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'soupconsEveilles' },
    enabledWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'deductions', amount: 4 },
        { kind: 'resourceAtLeast', resourceId: 'temoignages', amount: 2 },
        caseOpen,
      ],
    },
  },
  {
    id: 'rendreService',
    label: localizedKey('game:action.rendreService.label'),
    description: localizedKey('game:action.rendreService.description'),
    cooldownMs: 45000,
    yield: [{ resourceId: 'faveurs', amount: 2 }],
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'quaisBrume' },
  },

  // — Les fins. Les mauvaises sont des raccourcis toujours à portée de main ;
  // la bonne exige des preuves et un témoin. —
  {
    id: 'accuserVeuve',
    label: localizedKey('game:action.accuserVeuve.label'),
    description: localizedKey('game:action.accuserVeuve.description'),
    visibleWhen: {
      kind: 'and',
      all: [{ kind: 'storyNodeSeen', nodeId: 'troisPortraits' }, caseOpen],
    },
    onClick: [
      { kind: 'setFlag', key: 'accusedWidow', value: true },
      { kind: 'setFlag', key: 'caseOver', value: true },
    ],
  },
  {
    id: 'accuserFenn',
    label: localizedKey('game:action.accuserFenn.label'),
    description: localizedKey('game:action.accuserFenn.description'),
    visibleWhen: {
      kind: 'and',
      all: [{ kind: 'storyNodeSeen', nodeId: 'troisPortraits' }, caseOpen],
    },
    onClick: [
      { kind: 'setFlag', key: 'accusedFenn', value: true },
      { kind: 'setFlag', key: 'caseOver', value: true },
    ],
  },
  {
    id: 'accepterPotDeVin',
    label: localizedKey('game:action.accepterPotDeVin.label'),
    description: localizedKey('game:action.accepterPotDeVin.description'),
    yield: [{ resourceId: 'faveurs', amount: 100 }],
    visibleWhen: {
      kind: 'and',
      all: [{ kind: 'storyNodeSeen', nodeId: 'vasseurEnveloppe' }, caseOpen],
    },
    onClick: [
      { kind: 'setFlag', key: 'bribeTaken', value: true },
      { kind: 'setFlag', key: 'caseOver', value: true },
    ],
  },
  {
    id: 'accuserBrehat',
    label: localizedKey('game:action.accuserBrehat.label'),
    description: localizedKey('game:action.accuserBrehat.description'),
    visibleWhen: {
      kind: 'and',
      all: [{ kind: 'flagEquals', key: 'dossierSolide', value: true }, caseOpen],
    },
    enabledWhen: {
      kind: 'and',
      all: [
        { kind: 'resourceAtLeast', resourceId: 'preuves', amount: 5 },
        { kind: 'flagEquals', key: 'perrineTrust', value: true },
      ],
    },
    onClick: [
      { kind: 'setFlag', key: 'culpritAccused', value: true },
      { kind: 'setFlag', key: 'caseOver', value: true },
    ],
  },
];
