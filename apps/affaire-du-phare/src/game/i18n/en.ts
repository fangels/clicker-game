export const en: Record<string, string> = {
  'game:resource.observations.name': 'Observations',
  'game:resource.observations.description': 'Details gleaned from pacing the docks, the fog and the back yards.',
  'game:resource.indices.name': 'Clues',
  'game:resource.indices.description': 'Facts entered in the notebook, dated and placed.',
  'game:resource.temoignages.name': 'Testimonies',
  'game:resource.temoignages.description': 'Words pried from a port that would rather keep quiet.',
  'game:resource.deductions.name': 'Deductions',
  'game:resource.deductions.description': 'What remains when the accounts line up and the lies fall away.',
  'game:resource.faveurs.name': 'Favours',
  'game:resource.faveurs.description': 'The real currency of Port-Brume: services rendered, debts of fog.',
  'game:resource.preuves.name': 'Evidence',
  'game:resource.preuves.description': 'Dated, signed, admissible — what holds up before a judge.',
  'game:resource.suspicion.name': 'Suspicion',
  'game:resource.suspicion.description': 'Someone knows you are getting close. At 100, the bird flies.',

  'game:action.arpenterQuais.label': 'Pace the docks',
  'game:action.arpenterQuais.description': 'Walk, watch, listen. The fog always talks in the end.',
  'game:action.examinerIndice.label': 'Log a clue',
  'game:action.examinerIndice.description': 'Sort 3 observations into 1 dated clue.',
  'game:action.interroger.label': 'Question the locals',
  'game:action.interroger.description': 'Put 2 clues to the port folk for 1 testimony.',
  'game:action.recouper.label': 'Cross-check the facts',
  'game:action.recouper.description': 'Weigh 2 clues against 1 testimony for 1 deduction.',
  'game:action.filature.label': 'Night tail',
  'game:action.filature.description':
    'Follow a suspect in the dark: 5 observations for 2 testimonies and 1 clue. (Catches its breath for 60 s.)',
  'game:action.etablirPreuve.label': 'Build evidence',
  'game:action.etablirPreuve.description': 'Seal 4 deductions and 2 testimonies into 1 piece of hard evidence.',
  'game:action.rendreService.label': 'Do the port a favour',
  'game:action.rendreService.description':
    'Unload a crate, write a letter, find a dog: 2 favours. (45 s.)',
  'game:action.accuserVeuve.label': 'Accuse Anna Morvan',
  'game:action.accuserVeuve.description':
    'The widow hides letters and avoids your eyes. It would be so easy. (Irreversible.)',
  'game:action.accuserFenn.label': 'Accuse Fenn the smuggler',
  'game:action.accuserFenn.description':
    'A known criminal, at sea the night of the death. Everything points to him. (Irreversible.)',
  'game:action.accepterPotDeVin.label': 'Take Vasseur’s envelope',
  'game:action.accepterPotDeVin.description':
    'Close the case as an accident. The envelope is heavy, the fog forgetful. (Irreversible.)',
  'game:action.accuserBrehat.label': 'Confront Captain Bréhat',
  'game:action.accuserBrehat.description':
    'Requires 5 pieces of evidence and Perrine’s testimony. The truth, or nothing. (Irreversible.)',

  'game:upgrade.carnetMoleskine.name': 'Moleskine notebook',
  'game:upgrade.carnetMoleskine.description':
    'A clean notebook for a dirty case: unlocks clue-logging (+1 observation per round).',
  'game:upgrade.lampeTempete.name': 'Storm lantern',
  'game:upgrade.lampeTempete.description': 'The fog steps back from its flame (+1 observation per round).',
  'game:upgrade.bicyclette.name': 'The postman’s bicycle',
  'game:upgrade.bicyclette.description':
    'Bought for a song: the whole port within pedalling reach (+2 observations per round).',
  'game:upgrade.loupe.name': 'Watchmaker’s loupe',
  'game:upgrade.loupe.description': 'Every grain of sand turns talkative (+1 clue per log entry, stacks).',
  'game:upgrade.carteDuPort.name': 'Annotated harbour map',
  'game:upgrade.carteDuPort.description':
    'Who lives where, who owes whom: unlocks questioning (+1 clue per log entry).',
  'game:upgrade.perrineInformatrice.name': 'Perrine, informant',
  'game:upgrade.perrineInformatrice.description':
    'The dock girl sees everything and forgets nothing (+0.2 observation and +0.05 favour per second).',
  'game:upgrade.machineEcrire.name': 'Typewriter',
  'game:upgrade.machineEcrire.description': 'Facts in columns confess faster (+1 deduction per cross-check).',
  'game:upgrade.reseauDockers.name': 'Dockers’ network',
  'game:upgrade.reseauDockers.description':
    'The port’s strong arms remember your favours (+1 testimony per questioning, stacks).',
  'game:upgrade.veilleuseBureau.name': 'Gaslit office',
  'game:upgrade.veilleuseBureau.description': 'The case file works while you sleep (+0.03 clue per second).',
  'game:upgrade.montreGousset.name': 'Father’s pocket watch',
  'game:upgrade.montreGousset.description': 'Timing a tail is half of winning it (+1 testimony per tail).',
  'game:upgrade.indicsDuPort.name': 'Port informers',
  'game:upgrade.indicsDuPort.description':
    'Three taverns, three pairs of ears (+0.02 testimony per second, stacks).',
  'game:upgrade.archivesCapitainerie.name': 'Harbour-office archives',
  'game:upgrade.archivesCapitainerie.description':
    'Watch registers, crew rolls: the past in columns (+1 deduction per cross-check).',
  'game:upgrade.manteauSombre.name': 'Coat of fog',
  'game:upgrade.manteauSombre.description':
    'Fade into the port’s grey: suspicion climbs far more slowly (−0.05 per second).',
  'game:upgrade.dossierComplet.name': 'Prosecution file',
  'game:upgrade.dossierComplet.description':
    'Card folder, seals, copies: each piece calls for the next (+1 evidence per build).',

  'game:quest.lettreDeSoeur.name': 'Rosalie’s Letter',
  'game:quest.lettreDeSoeur.description': 'Take the measure of Port-Brume: gather 5 observations.',
  'game:quest.premiersIndices.name': 'First Traces',
  'game:quest.premiersIndices.description': 'Log 5 clues in the notebook, black on white.',
  'game:quest.voixDuPort.name': 'Voices of the Port',
  'game:quest.voixDuPort.description': 'Collect 5 testimonies between the taverns and the drying racks.',
  'game:quest.troisSuspects.name': 'Three Portraits',
  'game:quest.troisSuspects.description': 'Line up 8 deductions to narrow the serious suspects.',
  'game:quest.retrouverLesLettres.name': 'The Widow’s Letters',
  'game:quest.retrouverLesLettres.description':
    'Accumulate 30 clues: what Anna hides will surface in the end.',
  'game:quest.autopsieCache.name': 'The Buried Autopsy',
  'game:quest.autopsieCache.description': 'Doctor Lecoq only talks to friends of the port: hold 15 favours.',
  'game:quest.carnetDElias.name': 'Elias’s Notebook',
  'game:quest.carnetDElias.description':
    'Two night tails to find the keeper’s hiding place in the lantern room.',
  'game:quest.gaminDesQuais.name': 'Perrine’s Trust',
  'game:quest.gaminDesQuais.description':
    'Hold 25 favours: the girl only talks to those who give without counting.',
  'game:quest.ombreDuCoupable.name': 'The Culprit’s Shadow',
  'game:quest.ombreDuCoupable.description':
    'Build 5 pieces of evidence before suspicion reaches 100 — and without accusing lightly.',
  'game:quest.verdict.name': 'The Verdict',
  'game:quest.verdict.description': 'Confront the murderer of Elias Morvan. The real one.',

  'game:story.lettreRosalie.body':
    '“My brother Elias kept the Lighthouse of the Mists for twenty-one years. They found him at the foot of the stairs, and the police speak of a misstep. Elias never missed a step. Come, I beg you.” The coach sets you down in a fine rain; Port-Brume smells of salt, tar, and swallowed sentences.',
  'game:story.quaisBrume.body':
    'The docks stretch out in engraving grey: black hulls, hanging nets, sliding glances. At the end of the jetty, the dead lighthouse stands like a witness waiting to be questioned.',
  'game:story.carnetOuvre.body':
    'First page of the notebook: “Elias Morvan, 54, keeper. Died on the 12th, low tide.” The ink dries slowly in the damp air, as if it were still hesitating.',
  'game:story.premierEtrangete.body':
    'The lantern-room key turns up at the bottom of a tide pool, a hundred paces from the lighthouse. Keys do not walk downstairs on their own — and they do not cross jetties. Someone threw it there.',
  'game:story.regardsFuyants.body':
    'You have paced enough to know the cobbles by their first names. Curtains stir as you pass; Port-Brume watches you exactly the way one watches a squall.',
  'game:story.sceneDuPhare.body':
    'The lighthouse stairs, at last. The rail is sound, the steps dry; but the oil store is half empty, and on the iron of the door, four fresh scratches — as if a lantern had been unhooked in haste. Elias did not fall. He was helped.',
  'game:story.voixDesQuais.body':
    'Tongues loosen one by one, at the counter and under the drying racks. Three names keep returning, always the same, whispered in three different directions: the widow Anna, Fenn the smuggler, and — lower still — the harbour captain, Bréhat.',
  'game:story.rencontrePerrine.body':
    '“I see everything, mister. The boats, the people, the lies. But I don’t talk for free.” Perrine is twelve, with boots too big and the gaze of a court clerk. She spits in her hand and holds it out. You shake it.',
  'game:story.goelandBorgne.body':
    'The harbour office’s one-eyed gull has decided you are respectable. It follows you from mast to mast and drops a pea-coat button at your feet — who knows where it stole it. In this port, even the birds pay their debts.',
  'game:story.brumeMatinale.body':
    'The morning fog erases the open sea, and the port floats alone in the world. Somewhere in there, a murderer drinks his coffee believing you slower than he is.',
  'game:story.troisPortraits.body':
    'Three portraits pinned to your bedroom wall. Anna Morvan, who burns letters behind her house. Fenn, whose boat was out the night of the death. And Bréhat, harbour captain, so helpful he has twice offered to “spare you some formalities”. An innocent, a culprit of something else, and a liar. It remains to sort which is which.',
  'game:story.veuveLettres.body':
    'You finally recover one of Anna’s letters, half burnt: “…three years since the Sirène went down, and still I write to you…” Love letters to a sailor lost in the wreck. She is not hiding a crime; she is hiding a grief. Your notebook quietly strikes her from the list.',
  'game:story.fennAlibi.body':
    'You follow Fenn to a cove where his boat unloads crates of brandy. A smuggler, yes — and at the hour of the murder he was twenty cables out, busy cheating customs. Guilty, but not of this.',
  'game:story.vasseurEnveloppe.body':
    'Vasseur the shipowner receives you in an office smelling of cigars and varnish. “An accident is sad. A murder is bad for trade.” He slides an envelope across the blotter. “The seven o’clock train is excellent, they say.” He does not take the envelope back. It stays there, patient as a bad thought.',
  'game:story.docteurHesite.body':
    'Doctor Lecoq locks his door before speaking. “The lungs, detective. Not a drop of mist-water, no foam. A man no longer breathes when he falls already dead.” He pours you another bitter coffee. “I wrote none of that down. It was made clear to me that this was wiser.”',
  'game:story.journalDElias.body':
    'The hiding place was in the lantern’s base: a keeper’s notebook, salt-stained and meticulous. On the last page: “Night of the Sirène’s wreck: the light was out. It was no failure. I know who snuffed the lamp, and I know why. Tomorrow I speak.” Tomorrow, Elias died.',
  'game:story.perrineConfiance.body':
    'Perrine waits on your doorstep, paler than usual. “The night the keeper died, I was on the sea wall. I saw a captain’s lantern climb the lighthouse. A shuttered lantern, mister. There’s only one in this port.” She does not need to say the name. You both know it.',
  'game:story.lanterneRouge.body':
    'Three nights running, a red lantern blinks at the end of the south jetty, turned toward the open sea. Someone is still signalling to ships — the wreckers have not retired. They are only checking that nobody is watching.',
  'game:story.soupconsEveilles.body':
    'Your room has been searched — neatly, nothing broken, almost everything put back in its place. Almost. On the notebook, a smell of watch-deck tobacco. You are now hunting a man who knows he is hunted, and Port-Brume becomes a chessboard where the pawns look back.',
  'game:story.ombresAuxTrousses.body':
    'Footsteps behind you that stop when you stop. An oilskin silhouette at the corner of the fish market. You quicken your pace without running: running would admit that you know.',
  'game:story.manteauNuit.body':
    'Collar up, shoulders in, the gait of a tired docker: the coat of fog makes you one grey among greys. The footsteps behind you lose you more often.',
  'game:story.mureeDuSilence.body':
    'Doors close one by one. The barman wipes his glasses without seeing you, Lecoq “is not in”, even Perrine grows scarce. Someone has passed the word — and that someone wears braid. You are running out of time.',
  'game:story.preuvePremiere.body':
    'First piece in the file: the watch-register page, torn out and then copied by three witnesses — the night the Sirène wrecked, Bréhat had signed himself on watch at the lighthouse. The light did not die on its own: that night’s keeper snuffed it.',
  'game:story.filDeLaVerite.body':
    'Five pieces of evidence, tightly stitched: the falsified register, the missing oil, the shuttered lantern’s scratches, Lecoq’s deposition, Elias’s notebook. The motive has a name — the wrecked cargoes Bréhat sold on to Vasseur — and the murder has an hour. The file weighs on your arm like an anchor. All that is missing is the dawn.',

  'game:story.finVeuve.body':
    '⚖️ BAD ENDING — The Innocent. The gendarmes lead Anna Morvan away and she does not even struggle; she is used to the world being wrong about her. A month later the falsified register surfaces, but Anna is already broken, and Bréhat has had ample time to erase the rest. You leave Port-Brume on the seven o’clock train, and the engine’s whistle sounds like a sob. — Reopen the case and find the real culprit.',
  'game:story.finFenn.body':
    '⚖️ BAD ENDING — The Riot. To accuse Fenn was to accuse the docks entire: the port rises like a single tide. Three nights of riot, your window broken, the file scattered in the mud. Captain Bréhat “restores order” at the head of his men — there is talk of a medal. Elias’s murderer pins on a decoration. — Reopen the case and find the real culprit.',
  'game:story.finVasseur.body':
    '⚖️ BAD ENDING — The Envelope. The case is closed: “accidental fall”. The envelope sits heavy in your breast pocket, right over the heart — poor placement. Rosalie stops answering your letters. You will never again take a case by the sea: every foghorn, now, pronounces Elias’s name. — Reopen the case, and this time leave the envelope on the blotter.',
  'game:story.finFuite.body':
    '⚖️ BAD ENDING — The Boat in the Fog. At dawn the captain’s house stands empty, his registers burnt in a hearth still warm. A boat slipped out in the night without running lights — Bréhat knew the channel better than anyone, and you left him the time to use it. The file is complete and perfectly useless. — Reopen the case, and this time move fast and walk in the fog.',
  'game:story.finVerite.body':
    '🕯️ TRUE ENDING — The Light Returned. You take Bréhat at dawn, at the foot of the lighthouse, between two gendarmes from the county town whom Vasseur had no time to buy. He reads the file piece by piece, and his captain’s smile goes out like a snuffed lamp. “Elias meant to talk,” he says at last. “The wrecks fed everyone.” Not everyone, captain. On the sea wall, Anna weeps without hiding, and Perrine grips your sleeve very hard.',
  'game:story.phareRallume.body':
    'You stayed. The town council relit the Lighthouse of the Mists and its beam sweeps the bay, steady as a pulse. Perrine wears your old boots and a brand-new notebook; she logs the boats, the people, the lies. “First lesson,” you tell her, pointing at the fog: “everything that hides ends up moving.” The beam turns. The port breathes. The lighthouse affair is closed — and the lighthouse will not go dark again.',

  'ui:title': 'The Lighthouse Affair',
  'ui:resources': 'Case File',
  'ui:actions': 'Investigation',
  'ui:upgrades': 'Means',
  'ui:upgrades.empty': 'No further means within reach.',
  'ui:quests': 'Leads',
  'ui:quests.empty': 'No open lead.',
  'ui:quests.completed': 'Solved',
  'ui:story': 'Logbook',
  'ui:story.empty': 'The coach is nearing Port-Brume…',
  'ui:lang.label': 'Language',
  'ui:lang.fr': 'Français',
  'ui:lang.en': 'English',
  'ui:reset': 'Reopen the case (clear save)',
  'ui:cost': 'Cost',
  'ui:yield': 'Yield',
  'ui:buy': 'Acquire',
  'ui:purchased': 'Acquired',
  'ui:level': 'Level',
};

export default en;
