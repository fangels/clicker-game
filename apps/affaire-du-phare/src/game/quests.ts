import { localizedKey, type QuestDefinition } from '@clicker-game/engine';

export const quests: QuestDefinition[] = [
  {
    id: 'lettreDeSoeur',
    name: localizedKey('game:quest.lettreDeSoeur.name'),
    description: localizedKey('game:quest.lettreDeSoeur.description'),
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'observations', amount: 5 },
    rewards: [{ kind: 'setFlag', key: 'caseAccepted', value: true }],
  },
  {
    id: 'premiersIndices',
    name: localizedKey('game:quest.premiersIndices.name'),
    description: localizedKey('game:quest.premiersIndices.description'),
    startWhen: { kind: 'upgradePurchased', upgradeId: 'carnetMoleskine' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'indices', amount: 5 },
    rewards: [{ kind: 'setFlag', key: 'sceneExamined', value: true }],
  },
  {
    id: 'voixDuPort',
    name: localizedKey('game:quest.voixDuPort.name'),
    description: localizedKey('game:quest.voixDuPort.description'),
    startWhen: { kind: 'upgradePurchased', upgradeId: 'carteDuPort' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'temoignages', amount: 5 },
    rewards: [{ kind: 'setFlag', key: 'townTalked', value: true }],
  },
  {
    id: 'troisSuspects',
    name: localizedKey('game:quest.troisSuspects.name'),
    description: localizedKey('game:quest.troisSuspects.description'),
    startWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'townTalked', value: true },
        { kind: 'flagEquals', key: 'sceneExamined', value: true },
      ],
    },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'deductions', amount: 8 },
    rewards: [{ kind: 'setFlag', key: 'suspectsIdentified', value: true }],
  },
  {
    id: 'retrouverLesLettres',
    name: localizedKey('game:quest.retrouverLesLettres.name'),
    description: localizedKey('game:quest.retrouverLesLettres.description'),
    startWhen: { kind: 'storyNodeSeen', nodeId: 'troisPortraits' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'indices', amount: 30 },
    rewards: [
      { kind: 'setFlag', key: 'lettersFound', value: true },
      { kind: 'gainResource', resourceId: 'deductions', amount: 2 },
    ],
  },
  {
    id: 'autopsieCache',
    name: localizedKey('game:quest.autopsieCache.name'),
    description: localizedKey('game:quest.autopsieCache.description'),
    startWhen: { kind: 'flagEquals', key: 'suspectsIdentified', value: true },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 15 },
    rewards: [
      { kind: 'setFlag', key: 'autopsyRevealed', value: true },
      { kind: 'gainResource', resourceId: 'indices', amount: 5 },
    ],
  },
  {
    id: 'carnetDElias',
    name: localizedKey('game:quest.carnetDElias.name'),
    description: localizedKey('game:quest.carnetDElias.description'),
    startWhen: { kind: 'storyNodeSeen', nodeId: 'troisPortraits' },
    completeWhen: { kind: 'actionClickedAtLeast', actionId: 'filature', times: 2 },
    rewards: [
      { kind: 'setFlag', key: 'keeperJournal', value: true },
      { kind: 'gainResource', resourceId: 'deductions', amount: 3 },
    ],
  },
  {
    id: 'gaminDesQuais',
    name: localizedKey('game:quest.gaminDesQuais.name'),
    description: localizedKey('game:quest.gaminDesQuais.description'),
    startWhen: { kind: 'upgradePurchased', upgradeId: 'perrineInformatrice' },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 25 },
    rewards: [
      { kind: 'setFlag', key: 'perrineTrust', value: true },
      { kind: 'gainResource', resourceId: 'temoignages', amount: 5 },
    ],
  },
  {
    id: 'ombreDuCoupable',
    name: localizedKey('game:quest.ombreDuCoupable.name'),
    description: localizedKey('game:quest.ombreDuCoupable.description'),
    startWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'autopsyRevealed', value: true },
        { kind: 'flagEquals', key: 'keeperJournal', value: true },
      ],
    },
    completeWhen: { kind: 'resourceAtLeast', resourceId: 'preuves', amount: 5 },
    failWhen: {
      kind: 'or',
      any: [
        { kind: 'resourceAtLeast', resourceId: 'suspicion', amount: 100 },
        { kind: 'flagEquals', key: 'accusedWidow', value: true },
        { kind: 'flagEquals', key: 'accusedFenn', value: true },
        { kind: 'flagEquals', key: 'bribeTaken', value: true },
      ],
    },
    rewards: [{ kind: 'setFlag', key: 'dossierSolide', value: true }],
  },
  {
    id: 'verdict',
    name: localizedKey('game:quest.verdict.name'),
    description: localizedKey('game:quest.verdict.description'),
    startWhen: { kind: 'flagEquals', key: 'dossierSolide', value: true },
    completeWhen: { kind: 'flagEquals', key: 'culpritAccused', value: true },
    rewards: [{ kind: 'setFlag', key: 'justiceServed', value: true }],
  },
];
