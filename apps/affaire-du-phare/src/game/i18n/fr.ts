export const fr: Record<string, string> = {
  'game:resource.observations.name': 'Observations',
  'game:resource.observations.description': 'Détails glanés en arpentant les quais, la brume et les arrière-cours.',
  'game:resource.indices.name': 'Indices',
  'game:resource.indices.description': 'Faits consignés au carnet, datés et localisés.',
  'game:resource.temoignages.name': 'Témoignages',
  'game:resource.temoignages.description': 'Paroles arrachées à un port qui préfère se taire.',
  'game:resource.deductions.name': 'Déductions',
  'game:resource.deductions.description': 'Ce qui reste quand les récits se recoupent et que le faux tombe.',
  'game:resource.faveurs.name': 'Faveurs',
  'game:resource.faveurs.description': 'La monnaie réelle de Port-Brume : services rendus, dettes de brouillard.',
  'game:resource.preuves.name': 'Preuves',
  'game:resource.preuves.description': 'Pièces datées, signées, opposables — ce qui tient devant un juge.',
  'game:resource.suspicion.name': 'Suspicion',
  'game:resource.suspicion.description': 'Quelqu’un sait que tu approches. À 100, l’oiseau s’envole.',

  'game:action.arpenterQuais.label': 'Arpenter les quais',
  'game:action.arpenterQuais.description': 'Marcher, regarder, écouter. La brume finit toujours par parler.',
  'game:action.examinerIndice.label': 'Consigner un indice',
  'game:action.examinerIndice.description': 'Trier 3 observations pour en tirer 1 indice daté.',
  'game:action.interroger.label': 'Interroger les habitants',
  'game:action.interroger.description': 'Confronter 2 indices aux gens du port pour 1 témoignage.',
  'game:action.recouper.label': 'Recouper les faits',
  'game:action.recouper.description': 'Croiser 2 indices et 1 témoignage en 1 déduction.',
  'game:action.filature.label': 'Filature nocturne',
  'game:action.filature.description':
    'Suivre un suspect dans le noir : 5 observations pour 2 témoignages et 1 indice. (Reprend son souffle 60 s.)',
  'game:action.etablirPreuve.label': 'Étayer une preuve',
  'game:action.etablirPreuve.description': 'Sceller 4 déductions et 2 témoignages en 1 preuve opposable.',
  'game:action.rendreService.label': 'Rendre service au port',
  'game:action.rendreService.description':
    'Décharger une caisse, écrire une lettre, retrouver un chien : 2 faveurs. (45 s.)',
  'game:action.accuserVeuve.label': 'Accuser Anna Morvan',
  'game:action.accuserVeuve.description':
    'La veuve cache des lettres et fuit ton regard. Ce serait si simple. (Irréversible.)',
  'game:action.accuserFenn.label': 'Accuser Fenn le contrebandier',
  'game:action.accuserFenn.description':
    'Un criminel notoire, en mer la nuit du drame. Tout le désigne. (Irréversible.)',
  'game:action.accepterPotDeVin.label': 'Accepter l’enveloppe de Vasseur',
  'game:action.accepterPotDeVin.description':
    'Classer l’affaire en accident. L’enveloppe est lourde, la brume oublieuse. (Irréversible.)',
  'game:action.accuserBrehat.label': 'Confondre le capitaine Bréhat',
  'game:action.accuserBrehat.description':
    'Exige 5 preuves et le témoignage de Perrine. La vérité, ou rien. (Irréversible.)',

  'game:upgrade.carnetMoleskine.name': 'Carnet moleskine',
  'game:upgrade.carnetMoleskine.description':
    'Un carnet neuf pour une affaire sale : ouvre la consignation des indices (+1 observation par ronde).',
  'game:upgrade.lampeTempete.name': 'Lampe-tempête',
  'game:upgrade.lampeTempete.description':
    'La brume recule d’un pas devant sa flamme (+1 observation par ronde).',
  'game:upgrade.bicyclette.name': 'Bicyclette du facteur',
  'game:upgrade.bicyclette.description':
    'Rachetée une bouchée de pain : le port entier à portée de mollets (+2 observations par ronde).',
  'game:upgrade.loupe.name': 'Loupe d’horloger',
  'game:upgrade.loupe.description':
    'Chaque grain de sable devient bavard (+1 indice par consignation, cumulable).',
  'game:upgrade.carteDuPort.name': 'Carte du port annotée',
  'game:upgrade.carteDuPort.description':
    'Qui vit où, qui doit à qui : ouvre les interrogatoires (+1 indice par consignation).',
  'game:upgrade.perrineInformatrice.name': 'Perrine, informatrice',
  'game:upgrade.perrineInformatrice.description':
    'La gamine des quais voit tout et n’oublie rien (+0,2 observation et +0,05 faveur par seconde).',
  'game:upgrade.machineEcrire.name': 'Machine à écrire',
  'game:upgrade.machineEcrire.description':
    'Les faits alignés en colonnes avouent plus vite (+1 déduction par recoupement).',
  'game:upgrade.reseauDockers.name': 'Réseau des dockers',
  'game:upgrade.reseauDockers.description':
    'Les bras du port se souviennent de tes services (+1 témoignage par interrogatoire, cumulable).',
  'game:upgrade.veilleuseBureau.name': 'Bureau au gaz',
  'game:upgrade.veilleuseBureau.description':
    'Le dossier travaille pendant ton sommeil (+0,03 indice par seconde).',
  'game:upgrade.montreGousset.name': 'Montre à gousset du père',
  'game:upgrade.montreGousset.description':
    'Minuter une filature, c’est déjà la gagner (+1 témoignage par filature).',
  'game:upgrade.indicsDuPort.name': 'Indics du port',
  'game:upgrade.indicsDuPort.description':
    'Trois bistrots, trois paires d’oreilles (+0,02 témoignage par seconde, cumulable).',
  'game:upgrade.archivesCapitainerie.name': 'Archives de la capitainerie',
  'game:upgrade.archivesCapitainerie.description':
    'Registres de quart, rôles d’équipage : le passé en colonnes (+1 déduction par recoupement).',
  'game:upgrade.manteauSombre.name': 'Manteau de brume',
  'game:upgrade.manteauSombre.description':
    'Se fondre dans le gris du port : la suspicion monte bien plus lentement (−0,05 par seconde).',
  'game:upgrade.dossierComplet.name': 'Dossier d’accusation',
  'game:upgrade.dossierComplet.description':
    'Chemise cartonnée, sceaux, copies : chaque pièce en appelle une autre (+1 preuve par étayage).',

  'game:quest.lettreDeSoeur.name': 'La lettre de Rosalie',
  'game:quest.lettreDeSoeur.description':
    'Prendre la mesure de Port-Brume : rassemble 5 observations.',
  'game:quest.premiersIndices.name': 'Les premières traces',
  'game:quest.premiersIndices.description': 'Consigne 5 indices au carnet, noir sur blanc.',
  'game:quest.voixDuPort.name': 'Les voix du port',
  'game:quest.voixDuPort.description': 'Recueille 5 témoignages entre les bistrots et les séchoirs.',
  'game:quest.troisSuspects.name': 'Trois portraits',
  'game:quest.troisSuspects.description': 'Aligne 8 déductions pour cerner les suspects sérieux.',
  'game:quest.retrouverLesLettres.name': 'Les lettres de la veuve',
  'game:quest.retrouverLesLettres.description':
    'Accumule 30 indices : ce qu’Anna cache finira par affleurer.',
  'game:quest.autopsieCache.name': 'L’autopsie enterrée',
  'game:quest.autopsieCache.description':
    'Le docteur Lecoq ne parle qu’aux amis du port : tiens 15 faveurs.',
  'game:quest.carnetDElias.name': 'Le carnet d’Élias',
  'game:quest.carnetDElias.description':
    'Deux filatures nocturnes pour trouver la cachette du gardien dans la lanterne.',
  'game:quest.gaminDesQuais.name': 'La confiance de Perrine',
  'game:quest.gaminDesQuais.description':
    'Tiens 25 faveurs : la gamine ne parle qu’à ceux qui donnent sans compter.',
  'game:quest.ombreDuCoupable.name': 'L’ombre du coupable',
  'game:quest.ombreDuCoupable.description':
    'Étaye 5 preuves avant que la suspicion n’atteigne 100 — et sans accuser à la légère.',
  'game:quest.verdict.name': 'Le verdict',
  'game:quest.verdict.description': 'Confonds le meurtrier d’Élias Morvan. Le vrai.',

  'game:story.lettreRosalie.body':
    '« Mon frère Élias gardait le Phare des Brumes depuis vingt et un ans. On l’a retrouvé au pied de l’escalier, et la police parle d’un faux pas. Élias ne faisait jamais de faux pas. Venez, je vous en prie. » La diligence te dépose sous une pluie fine ; Port-Brume sent le sel, le goudron et les phrases qu’on ravale.',
  'game:story.quaisBrume.body':
    'Les quais s’étirent dans un gris de gravure : coques noires, filets suspendus, regards qui glissent. Au bout de la jetée, le phare éteint tient debout comme un témoin qui attend qu’on l’interroge.',
  'game:story.carnetOuvre.body':
    'Première page du carnet : « Élias Morvan, 54 ans, gardien. Mort le 12, marée basse. » L’encre sèche lentement dans l’air humide, comme si elle hésitait encore.',
  'game:story.premierEtrangete.body':
    'La clef de la salle de la lanterne, tu la retrouves au fond d’une flaque de marée, à cent pas du phare. Les clefs ne descendent pas les escaliers toutes seules — et elles ne traversent pas les jetées. Quelqu’un l’a jetée là.',
  'game:story.regardsFuyants.body':
    'À force d’arpenter, tu connais les pavés par leur prénom. Les rideaux bougent sur ton passage ; Port-Brume te regarde exactement comme on surveille une bourrasque.',
  'game:story.sceneDuPhare.body':
    'L’escalier du phare, enfin. La rampe est solide, les marches sèches ; mais la réserve d’huile est à moitié vide, et sur le fer de la porte, quatre rayures fraîches — comme faites par une lanterne qu’on aurait décrochée à la hâte. Élias n’est pas tombé. On l’a aidé.',
  'game:story.voixDesQuais.body':
    'Les langues se délient une à une, au comptoir et sous les séchoirs. Trois noms reviennent, toujours les mêmes, chuchotés dans trois directions différentes : la veuve Anna, Fenn le contrebandier, et — plus bas encore — le capitaine du port, Bréhat.',
  'game:story.rencontrePerrine.body':
    'Perrine a douze ans, des bottes trop grandes et le regard d’un greffier. « Je vois tout, m’sieur. Les bateaux, les gens, les mensonges. Mais je cause pas gratis. » Elle crache dans sa main et te la tend. Tu la serres.',
  'game:story.goelandBorgne.body':
    'Le goéland borgne de la capitainerie a décidé que tu étais fréquentable. Il te suit de mât en mât et laisse tomber à tes pieds un bouton de vareuse — qui sait où il l’a volé. Au port, même les oiseaux paient leurs dettes.',
  'game:story.brumeMatinale.body':
    'La brume du matin efface le large, et le port flotte seul au monde. Quelque part là-dedans, un meurtrier boit son café en te croyant plus lent que lui.',
  'game:story.troisPortraits.body':
    'Trois portraits punaisés au mur de ta chambre. Anna Morvan, qui brûle des lettres derrière sa maison. Fenn, dont la barque est sortie la nuit du drame. Et Bréhat, capitaine du port, si serviable qu’il t’a proposé deux fois de « t’éviter des démarches ». Un innocent, un coupable d’autre chose, et un menteur. Reste à savoir qui est quoi.',
  'game:story.veuveLettres.body':
    'Les lettres d’Anna, tu finis par en retrouver une, à demi brûlée : « …trois ans que la Sirène a sombré, et je t’écris encore… » Des lettres d’amour à un marin mort dans le naufrage. Elle ne cache pas un crime ; elle cache un chagrin. Ton carnet la raye doucement de la liste.',
  'game:story.fennAlibi.body':
    'Tu suis Fenn jusqu’à une crique où sa barque décharge des caisses d’eau-de-vie. Un contrebandier, oui — et à l’heure du meurtre, il était à vingt encablures, occupé à frauder la douane. Coupable, mais pas de ça.',
  'game:story.vasseurEnveloppe.body':
    'L’armateur Vasseur te reçoit dans un bureau qui sent le cigare et le vernis. « Un accident, c’est triste. Un meurtre, c’est mauvais pour le commerce. » Il pousse une enveloppe sur le sous-main. « Le train de sept heures est excellent, paraît-il. » Il ne retire pas l’enveloppe. Elle reste là, patiente comme une mauvaise pensée.',
  'game:story.docteurHesite.body':
    'Le docteur Lecoq ferme sa porte à clef avant de parler. « Les poumons, détective. Pas une goutte d’eau de brume, pas d’écume. On ne respire plus quand on tombe déjà mort. » Il te ressert un café amer. « Je n’ai rien écrit de tout ça. On m’a fait comprendre que c’était mieux. »',
  'game:story.journalDElias.body':
    'La cachette était dans le socle de la lanterne : un carnet de gardien, salé et méticuleux. À la dernière page : « Nuit du naufrage de la Sirène : le feu était éteint. Ce n’était pas une panne. Je sais qui a soufflé la lampe, et je sais pourquoi. Demain je parle. » Demain, Élias est mort.',
  'game:story.perrineConfiance.body':
    'Perrine t’attend sur ton seuil, plus pâle que d’habitude. « La nuit où le gardien est mort, j’étais sur la digue. J’ai vu une lanterne de capitaine monter au phare. Une lanterne à volet, m’sieur. Y en a qu’une au port. » Elle n’a pas besoin de dire le nom. Vous le savez tous les deux.',
  'game:story.lanterneRouge.body':
    'Trois nuits de suite, une lanterne rouge cligne au bout de la jetée sud, tournée vers le large. Quelqu’un fait encore des signaux aux bateaux — les naufrageurs n’ont pas pris leur retraite. Ils vérifient juste que personne ne regarde.',
  'game:story.soupconsEveilles.body':
    'Ta chambre a été fouillée — proprement, sans rien casser, en remettant presque tout à sa place. Presque. Sur le carnet, une odeur de tabac de quart. Tu chasses désormais un homme qui sait qu’il est chassé, et Port-Brume devient un jeu d’échecs où les pions te regardent.',
  'game:story.ombresAuxTrousses.body':
    'Des pas derrière toi qui s’arrêtent quand tu t’arrêtes. Une silhouette cirée au coin de la halle aux poissons. Tu presses le pas sans courir : courir, ce serait avouer que tu sais.',
  'game:story.manteauNuit.body':
    'Col relevé, épaules rentrées, le pas d’un docker fatigué : le manteau de brume fait de toi un gris parmi les gris. Les pas derrière toi se perdent plus souvent.',
  'game:story.mureeDuSilence.body':
    'Les portes se ferment une à une. Le bistrotier essuie ses verres sans te voir, Lecoq « n’est pas là », même Perrine se fait rare. Quelqu’un a passé le mot — et ce quelqu’un porte des galons. Il te reste peu de temps.',
  'game:story.preuvePremiere.body':
    'Première pièce du dossier : la page du registre de quart, arrachée puis recopiée par trois témoins — la nuit du naufrage de la Sirène, Bréhat s’était inscrit de garde au phare. Le feu ne s’est pas éteint tout seul : son gardien de cette nuit-là l’a soufflé.',
  'game:story.filDeLaVerite.body':
    'Cinq preuves, cousues serré : le registre falsifié, l’huile manquante, les rayures de la lanterne à volet, la déposition de Lecoq, le carnet d’Élias. Le mobile a un nom — les cargaisons naufragées que Bréhat revendait à Vasseur — et le meurtre a une heure. Le dossier pèse au bout de ton bras comme une ancre. Il ne manque que l’aube.',

  'game:story.finVeuve.body':
    '⚖️ MAUVAISE FIN — L’innocente. Les gendarmes emmènent Anna Morvan qui ne se débat même pas ; elle a l’habitude que le monde se trompe sur elle. Un mois plus tard, le registre falsifié refait surface, mais Anna est déjà brisée, et Bréhat a eu tout le temps d’effacer le reste. Tu quittes Port-Brume par le train de sept heures, et le sifflet de la locomotive ressemble à un sanglot. — Recommence l’enquête pour trouver le vrai coupable.',
  'game:story.finFenn.body':
    '⚖️ MAUVAISE FIN — L’émeute. Accuser Fenn, c’était accuser les quais entiers : le port se lève comme une seule marée. Trois nuits d’émeute, ta fenêtre brisée, le dossier éparpillé dans la boue. Le capitaine Bréhat « rétablit l’ordre » à la tête de ses hommes — on parle de le décorer. Le meurtrier d’Élias épingle une médaille. — Recommence l’enquête pour trouver le vrai coupable.',
  'game:story.finVasseur.body':
    '⚖️ MAUVAISE FIN — L’enveloppe. L’affaire est classée : « chute accidentelle ». L’enveloppe pèse lourd dans ta poche intérieure, juste sur le cœur — mauvais endroit. Rosalie ne répond plus à tes lettres. Tu ne reprendras jamais d’affaire en bord de mer : chaque corne de brume, désormais, prononce le nom d’Élias. — Recommence l’enquête, et cette fois, laisse l’enveloppe sur le sous-main.',
  'game:story.finFuite.body':
    '⚖️ MAUVAISE FIN — La barque dans la brume. À l’aube, la maison du capitaine est vide, ses registres brûlés dans l’âtre encore tiède. Une barque a pris le large dans la nuit, sans feu de position — Bréhat connaissait la passe mieux que personne, et tu lui as laissé le temps de l’emprunter. Le dossier est complet et parfaitement inutile. — Recommence l’enquête, et cette fois, fais vite et marche dans la brume.',
  'game:story.finVerite.body':
    '🕯️ VRAIE FIN — La lumière rendue. Tu cueilles Bréhat à l’aube, au pied du phare, entre deux gendarmes du chef-lieu que Vasseur n’a pas eu le temps d’acheter. Il lit le dossier, pièce par pièce, et son sourire de capitaine s’éteint comme un feu qu’on souffle. « Élias voulait parler », dit-il enfin. « Les naufrages nourrissaient tout le monde. » Pas tout le monde, capitaine. Sur la digue, Anna pleure sans se cacher, et Perrine te tient la manche très fort.',
  'game:story.phareRallume.body':
    'Tu es resté. Le conseil municipal a rallumé le Phare des Brumes et la lumière balaie la baie, régulière comme un pouls. Perrine porte tes vieilles bottes et un carnet neuf ; elle consigne les bateaux, les gens, les mensonges. « Première leçon », lui dis-tu en montrant la brume : « tout ce qui se cache finit par bouger. » Le faisceau tourne. Le port respire. L’affaire du phare est close — et le phare, lui, ne s’éteindra plus.',

  'ui:title': 'L’Affaire du Phare',
  'ui:resources': 'Dossier',
  'ui:actions': 'Enquête',
  'ui:upgrades': 'Moyens',
  'ui:upgrades.empty': 'Aucun moyen supplémentaire à portée.',
  'ui:quests': 'Pistes',
  'ui:quests.empty': 'Aucune piste ouverte.',
  'ui:quests.completed': 'Élucidées',
  'ui:story': 'Journal de bord',
  'ui:story.empty': 'La diligence approche de Port-Brume…',
  'ui:lang.label': 'Langue',
  'ui:lang.fr': 'Français',
  'ui:lang.en': 'English',
  'ui:reset': 'Rouvrir l’enquête (effacer la sauvegarde)',
  'ui:cost': 'Coût',
  'ui:yield': 'Gain',
  'ui:buy': 'Se procurer',
  'ui:purchased': 'Acquis',
  'ui:level': 'Niveau',
};

export default fr;
