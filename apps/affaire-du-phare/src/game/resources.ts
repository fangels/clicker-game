import { localizedKey, type ResourceDefinition } from '@clicker-game/engine';

export const resources: ResourceDefinition[] = [
  {
    id: 'observations',
    name: localizedKey('game:resource.observations.name'),
    description: localizedKey('game:resource.observations.description'),
    initial: 0,
  },
  {
    id: 'indices',
    name: localizedKey('game:resource.indices.name'),
    description: localizedKey('game:resource.indices.description'),
    initial: 0,
    visibleWhen: { kind: 'upgradePurchased', upgradeId: 'carnetMoleskine' },
  },
  {
    id: 'temoignages',
    name: localizedKey('game:resource.temoignages.name'),
    description: localizedKey('game:resource.temoignages.description'),
    initial: 0,
    visibleWhen: { kind: 'upgradePurchased', upgradeId: 'carteDuPort' },
  },
  {
    id: 'deductions',
    name: localizedKey('game:resource.deductions.name'),
    description: localizedKey('game:resource.deductions.description'),
    initial: 0,
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'voixDesQuais' },
  },
  {
    id: 'faveurs',
    name: localizedKey('game:resource.faveurs.name'),
    description: localizedKey('game:resource.faveurs.description'),
    initial: 0,
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'quaisBrume' },
  },
  {
    id: 'preuves',
    name: localizedKey('game:resource.preuves.name'),
    description: localizedKey('game:resource.preuves.description'),
    initial: 0,
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'soupconsEveilles' },
  },
  {
    id: 'suspicion',
    name: localizedKey('game:resource.suspicion.name'),
    description: localizedKey('game:resource.suspicion.description'),
    initial: 0,
    min: 0,
    max: 100,
    visibleWhen: { kind: 'storyNodeSeen', nodeId: 'soupconsEveilles' },
  },
];
