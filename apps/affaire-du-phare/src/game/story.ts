import { localizedKey, type StoryNodeDefinition } from '@clicker-game/engine';

// Prologue → scène du crime → trois suspects → traque sous pression
// (compteur de suspicion) → cinq fins : quatre mauvaises (deux accusations à
// tort, la corruption, la fuite du coupable) et une bonne. Les fins posent
// caseOver=true, ce qui gèle les outils d'enquête.
export const story: StoryNodeDefinition[] = [
  // — Prologue —
  {
    id: 'lettreRosalie',
    body: localizedKey('game:story.lettreRosalie.body'),
    triggerWhen: { kind: 'always' },
  },
  {
    id: 'quaisBrume',
    body: localizedKey('game:story.quaisBrume.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'observations', amount: 3 },
  },
  {
    id: 'carnetOuvre',
    body: localizedKey('game:story.carnetOuvre.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'carnetMoleskine' },
  },
  {
    id: 'premierEtrangete',
    body: localizedKey('game:story.premierEtrangete.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'indices', amount: 1 },
  },
  {
    id: 'regardsFuyants',
    body: localizedKey('game:story.regardsFuyants.body'),
    triggerWhen: { kind: 'actionClickedAtLeast', actionId: 'arpenterQuais', times: 25 },
  },

  // — Acte 1 : la scène —
  {
    id: 'sceneDuPhare',
    body: localizedKey('game:story.sceneDuPhare.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'premiersIndices' },
  },
  {
    id: 'voixDesQuais',
    body: localizedKey('game:story.voixDesQuais.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'voixDuPort' },
  },
  {
    id: 'rencontrePerrine',
    body: localizedKey('game:story.rencontrePerrine.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'perrineInformatrice' },
  },
  {
    id: 'goelandBorgne',
    body: localizedKey('game:story.goelandBorgne.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'faveurs', amount: 10 },
    effects: [{ kind: 'gainResource', resourceId: 'faveurs', amount: 3 }],
  },
  {
    id: 'brumeMatinale',
    body: localizedKey('game:story.brumeMatinale.body'),
    triggerWhen: { kind: 'actionClickedAtLeast', actionId: 'arpenterQuais', times: 60 },
  },

  // — Acte 2 : trois suspects —
  {
    id: 'troisPortraits',
    body: localizedKey('game:story.troisPortraits.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'troisSuspects' },
  },
  {
    id: 'veuveLettres',
    body: localizedKey('game:story.veuveLettres.body'),
    triggerWhen: { kind: 'flagEquals', key: 'lettersFound', value: true },
  },
  {
    id: 'fennAlibi',
    body: localizedKey('game:story.fennAlibi.body'),
    triggerWhen: { kind: 'actionClickedAtLeast', actionId: 'filature', times: 1 },
  },
  {
    id: 'vasseurEnveloppe',
    body: localizedKey('game:story.vasseurEnveloppe.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'deductions', amount: 12 },
  },
  {
    id: 'docteurHesite',
    body: localizedKey('game:story.docteurHesite.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'autopsieCache' },
  },
  {
    id: 'journalDElias',
    body: localizedKey('game:story.journalDElias.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'carnetDElias' },
  },
  {
    id: 'perrineConfiance',
    body: localizedKey('game:story.perrineConfiance.body'),
    triggerWhen: { kind: 'flagEquals', key: 'perrineTrust', value: true },
  },
  {
    id: 'lanterneRouge',
    body: localizedKey('game:story.lanterneRouge.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'deductions', amount: 15 },
  },

  // — Acte 3 : la traque. soupconsEveilles arme le compteur de suspicion. —
  {
    id: 'soupconsEveilles',
    body: localizedKey('game:story.soupconsEveilles.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'autopsyRevealed', value: true },
        { kind: 'flagEquals', key: 'keeperJournal', value: true },
      ],
    },
    effects: [
      {
        kind: 'addModifier',
        modifier: {
          id: 'soupcons-tick',
          target: { kind: 'tickRate', resourceId: 'suspicion' },
          op: 'add',
          value: 0.08,
          sourceId: 'soupconsEveilles',
        },
      },
    ],
  },
  {
    id: 'ombresAuxTrousses',
    body: localizedKey('game:story.ombresAuxTrousses.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'suspicion', amount: 30 },
  },
  {
    id: 'manteauNuit',
    body: localizedKey('game:story.manteauNuit.body'),
    triggerWhen: { kind: 'upgradePurchased', upgradeId: 'manteauSombre' },
  },
  {
    id: 'mureeDuSilence',
    body: localizedKey('game:story.mureeDuSilence.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'suspicion', amount: 60 },
  },
  {
    id: 'preuvePremiere',
    body: localizedKey('game:story.preuvePremiere.body'),
    triggerWhen: { kind: 'resourceAtLeast', resourceId: 'preuves', amount: 1 },
  },
  {
    id: 'filDeLaVerite',
    body: localizedKey('game:story.filDeLaVerite.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'ombreDuCoupable' },
  },

  // — Les cinq fins —
  {
    id: 'finVeuve',
    body: localizedKey('game:story.finVeuve.body'),
    triggerWhen: { kind: 'flagEquals', key: 'accusedWidow', value: true },
  },
  {
    id: 'finFenn',
    body: localizedKey('game:story.finFenn.body'),
    triggerWhen: { kind: 'flagEquals', key: 'accusedFenn', value: true },
  },
  {
    id: 'finVasseur',
    body: localizedKey('game:story.finVasseur.body'),
    triggerWhen: { kind: 'flagEquals', key: 'bribeTaken', value: true },
  },
  {
    id: 'finFuite',
    body: localizedKey('game:story.finFuite.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'storyNodeSeen', nodeId: 'soupconsEveilles' },
        { kind: 'resourceAtLeast', resourceId: 'suspicion', amount: 100 },
        { kind: 'not', cond: { kind: 'flagEquals', key: 'caseOver', value: true } },
      ],
    },
    effects: [{ kind: 'setFlag', key: 'caseOver', value: true }],
  },
  {
    id: 'finVerite',
    body: localizedKey('game:story.finVerite.body'),
    triggerWhen: { kind: 'questCompleted', questId: 'verdict' },
  },

  // — Épilogue (bonne fin uniquement) —
  {
    id: 'phareRallume',
    body: localizedKey('game:story.phareRallume.body'),
    triggerWhen: {
      kind: 'and',
      all: [
        { kind: 'flagEquals', key: 'justiceServed', value: true },
        { kind: 'resourceAtLeast', resourceId: 'observations', amount: 200 },
      ],
    },
  },
];
