/* Questions du quiz, saison par saison.
/* niveau : 1 = Kevin, 2 = Jim, 3 = Dwight
   [niveau, question, réponse affichée, réponses acceptées, 3 mauvaises propositions, anecdote] */
const S=[
{t:"Le pilote et les débuts",q:[
[1,"Dans quelle ville de Pennsylvanie se trouve l'agence Dunder Mifflin où travaille Michael ?","Scranton",["scranton"],["Stamford","Nashua","Utica"],"L'agence de Scranton est le décor de toute la série. Stamford, Nashua et Utica sont d'autres agences qu'on croise plus tard."],
[1,"Dans le pilote, dans quoi Jim enferme-t-il l'agrafeuse de Dwight ?","De la gelée (Jell-O)",["gelee","jello","jell o","jelly","gelatine","gelée"],["Un tiroir fermé à clé","Du papier bulle","Une boîte à chaussures"],"La gelée devient le symbole des farces de Jim. Dwight jure de se venger."],
[1,"Comment s'appelle la réceptionniste de l'agence ?","Pam",["pam","pam beesly","pamela","beesly"],["Angela","Kelly","Meredith"],"Pam Beesly, réceptionniste et dessinatrice frustrée, fiancée au début à Roy."],
[2,"Comment s'appelle le fiancé de Pam dans la saison 1 ?","Roy",["roy","roy anderson","anderson"],["Darryl","Todd","Danny"],"Roy Anderson travaille à l'entrepôt. Les fiançailles durent depuis trois ans au début de la série."],
[2,"Dans « Basketball », contre quel service les employés du bureau jouent-ils un match ?","L'entrepôt",["entrepot","l entrepot","warehouse","les gars de l entrepot","entrepôt"],["La comptabilité","L'agence de Stamford","Le siège de New York"],"Michael laisse Stanley sur le banc… avant de se rendre compte qu'il sait jouer."],
[2,"Dans « Diversity Day », comment s'appelle le formateur venu animer la séance sur la diversité ?","Mr. Brown",["mr brown","monsieur brown","brown"],["Mr. Green","Mr. Scott","Mr. Wallace"],"Michael lui vole la vedette en rejouant un sketch de Chris Rock. Les cartes sur le front, c'est lui qui les invente ensuite."],
[3,"Dans le pilote, pour quelle raison Michael fait-il semblant de renvoyer Pam devant la caméra ?","Le vol de Post-it",["post it","postit","post its","vol de post it","voler des post it"],["Elle est toujours en retard","Elle a cassé la photocopieuse","Elle a lu ses mails"],"Une « blague » qui fait pleurer Pam. Michael est très fier de son jeu d'acteur."],
[3,"Dans « Hot Girl », que vend Katy, la vendeuse qui passe au bureau ?","Des sacs à main",["sacs a main","sac a main","sacs","sac","purses","sacoches"],["Des parfums","Des bougies","Des lunettes de soleil"],"Michael, Dwight et Jim lui tournent autour. C'est Jim qui la raccompagne."]
]},
{t:"Dundies et barbecue",q:[
[1,"Comment s'appelle la cérémonie de récompenses que Michael organise chaque année ?","Les Dundies",["dundies","dundie","les dundies","dundie awards"],["Les Scotties","Les Mifflins","Les Scranties"],"La cérémonie a lieu au Chili's. Pam y gagne le Dundie des « chaussures les plus blanches »."],
[1,"Sur quel appareil Michael se brûle-t-il le pied dans « The Injury » ?","Un grill George Foreman",["george foreman","grill","gril","barbecue","foreman","grill george foreman","plancha"],["Un fer à repasser","Une bouilloire","Un grille-pain"],"Il voulait du bacon dès le réveil. Il garde le grill à côté du lit."],
[1,"Au Yankee swap de Noël, quel cadeau Jim avait-il préparé pour Pam ?","Une théière",["theiere","teapot","la theiere","théière"],["Un iPod","Une bougie parfumée","Un mug"],"La théière cache des souvenirs pour Pam… et une carte qu'il finit par reprendre."],
[2,"Dans le scénario écrit par Michael, comment s'appelle l'agent secret héros de l'histoire ?","Michael Scarn",["michael scarn","scarn","agent michael scarn"],["Michael Klump","Prison Mike","Date Mike"],"Le script est lu par erreur pendant « The Client ». Le film sortira en saison 7."],
[2,"Dans « The Fire », qu'est-ce que Ryan laisse brûler dans le four ?","Une pita au fromage",["pita","pita au fromage","cheesy pita","pain pita","pita fromage"],["Un bagel","Du popcorn","Une pizza surgelée"],"Dwight improvise « Ryan started the fire » sur l'air de Billy Joel."],
[2,"Pour le Père Noël secret, quel cadeau Michael offre-t-il à Ryan ?","Un iPod vidéo",["ipod","ipod video","un ipod"],["Une montre","Un appareil photo","Une PlayStation"],"Budget autorisé : 20 dollars. Michael en dépense 400, puis boude son gant de cuisine fait main."],
[3,"Dans « Halloween », quel employé Michael finit-il par renvoyer ?","Devon",["devon","devon white"],["Creed","Toby","Billy"],"Il devait renvoyer Creed, mais Creed retourne la situation en deux minutes."],
[3,"Dans « Office Olympics », avec quoi sont fabriquées les médailles ?","Des couvercles de yaourt",["couvercles de yaourt","couvercle de yaourt","yaourt","yogurt lids","opercules de yaourt","couvercles de yogourt","yogourt"],["Des capsules de bière","Des CD","Des trombones"],"Ce sont les couvercles des yaourts de Michael. Il en mange beaucoup."]
]},
{t:"Stamford et le Benihana",q:[
[1,"Dans quelle agence Jim est-il muté au début de la saison 3 ?","Stamford",["stamford"],["Nashua","Utica","Albany"],"Il y rencontre Andy et Karen avant la fusion avec Scranton."],
[1,"Quel surnom Andy donne-t-il à Jim ?","Big Tuna",["big tuna","gros thon","thon","tuna"],["Big Turkey","Jimbo","Tall Jim"],"Parce que Jim mangeait un sandwich au thon son premier jour. Andy ne l'appelle quasiment jamais autrement."],
[1,"Dans « The Convict », quel personnage Michael invente-t-il pour parler de la prison ?","Prison Mike",["prison mike","prisonmike"],["Mike Scarn","Jail Mike","Mike le Dingue"],"Avec un bandana. Son pire souvenir : les Dementors."],
[2,"Comment s'appelle la collègue de Stamford avec qui Jim sort ?","Karen",["karen","karen filippelli","filippelli"],["Holly","Jan","Erin"],"Elle arrive à Scranton avec la fusion et devient plus tard directrice à Utica."],
[2,"Dans « A Benihana Christmas », comment Andy reconnaît-il la serveuse qu'il a ramenée ?","Il l'a marquée au feutre",["feutre","marqueur","sharpie","stylo","au feutre","marquee"],["Il lui a pris son badge","Il a pris une photo","Il retient son parfum"],"Une soirée de Noël parallèle s'organise pendant ce temps au bureau, montée par Pam et Karen."],
[2,"Qui obtient le poste au siège de New York à la fin de la saison 3 ?","Ryan",["ryan","ryan howard"],["Michael","Jim","Karen"],"Michael, Jim et Karen passent l'entretien. C'est l'ancien intérimaire qui l'emporte."],
[3,"Comment s'appelle le groupe a cappella d'Andy à Cornell ?","Here Comes Treble",["here comes treble","herecomestreble"],["Cornell Harmonics","Big Red Notes","The Treble Makers"],"Son surnom dans le groupe : Boner Champ."],
[3,"Dans « Grief Counseling », pour qui Michael organise-t-il des funérailles sur le parking ?","Un oiseau mort",["oiseau","un oiseau","oiseau mort","bird","pigeon"],["Un poisson rouge","Son ancien patron","Un hamster"],"Tout part de la mort d'Ed Truck, son ancien patron. Le deuil se reporte sur l'oiseau."]
]},
{t:"Fun Run et Dinner Party",q:[
[1,"Dans « Fun Run », qui Michael renverse-t-il avec sa voiture ?","Meredith",["meredith","meredith palmer"],["Toby","Creed","Phyllis"],"Elle a la rage en plus de la jambe cassée. La course caritative s'appelle Rabies Awareness Fun Run."],
[1,"Qui lance à Michael le célèbre « Did I stutter? » ?","Stanley",["stanley","stanley hudson"],["Oscar","Darryl","Kevin"],"Michael met tout l'épisode à s'en remettre."],
[1,"Où part Toby quand il quitte Dunder Mifflin ?","Au Costa Rica",["costa rica","costarica"],["Au Mexique","En Floride","Au Canada"],"Michael lui organise un pot de départ hors de prix. Toby revient en saison 5."],
[2,"Comment s'appelle le chat d'Angela que Dwight « libère de ses souffrances » ?","Sprinkles",["sprinkles"],["Princess Lady","Bandit","Garbage"],"Angela le retrouve dans le congélateur de Dwight. Leur liaison ne s'en remet pas."],
[2,"Dans « Dinner Party », qu'est-ce que Jan lance sur la télé de Michael ?","Un Dundie",["dundie","un dundie","trophee","trophée","dundie award"],["Une assiette","Une bougie","Un verre de vin"],"La télé était minuscule. Michael, lui, dort sur un petit banc au pied du lit."],
[2,"Dans « Launch Party », qui Michael retient-il au bureau ?","Un livreur de pizza",["livreur","livreur de pizza","pizza","pizza boy","le livreur"],["Un client","Un technicien","Le facteur"],"Tout ça pour faire valoir un coupon de réduction."],
[3,"Dans « Money », sous quel nom Dwight transforme-t-il sa ferme en chambres d'hôtes ?","Schrute Farms",["schrute farms","schrute farm","ferme schrute","la ferme schrute"],["Beet Farm Inn","Mose's Barn","Schrute Manor"],"Agrotourisme, betteraves, et une chambre « irrigation »."],
[3,"Comment s'appelle le site web lancé par Ryan au siège ?","Dunder Mifflin Infinity",["dunder mifflin infinity","infinity","dmi"],["Dunder Mifflin Online","Paper Plus","WUPHF"],"Le lancement est un fiasco. WUPHF viendra plus tard."]
]},
{t:"Michael Scott Paper Company",q:[
[1,"Comment s'appelle l'entreprise que Michael crée après avoir démissionné ?","Michael Scott Paper Company",["michael scott paper company","michael scott paper","mspc","michael scott paper co"],["Scott & Co","Scranton Paper","Michael Paper Inc."],"Locaux : un minuscule bureau dans le même immeuble. Équipe : Pam et Ryan."],
[1,"Où Jim demande-t-il Pam en mariage ?","Sur une aire d'autoroute",["station service","aire d autoroute","station essence","aire de repos","parking","autoroute","sous la pluie"],["Au bureau","Au Chili's","À Niagara"],"Jim avoue avoir acheté la bague une semaine après le début de leur relation."],
[1,"Dans « Stress Relief », qui fait une crise cardiaque ?","Stanley",["stanley","stanley hudson"],["Michael","Kevin","Creed"],"C'est l'exercice d'incendie de Dwight qui tourne mal. Angela jette Bandit au plafond."],
[2,"Comment s'appelle le vice-président envoyé par le siège pour surveiller Michael ?","Charles Miner",["charles miner","charles","miner"],["David Wallace","Robert California","Gabe Lewis"],"Jim n'arrive jamais à le mettre dans sa poche."],
[2,"Quelle opération inspirée de Willy Wonka Michael lance-t-il ?","Des tickets d'or",["ticket d or","tickets d or","golden ticket","golden tickets","ticket dore","tickets dores"],["Une loterie de Noël","Un jeu à gratter","Une chasse au trésor"],"Michael veut faire porter le chapeau à Dwight… jusqu'à ce que l'idée attire le client Blue Cross."],
[2,"Quel nom Michael donne-t-il à son ancien local, transformé en discothèque à midi ?","Café Disco",["cafe disco","disco"],["Club Michael","Le Scranton Dance","Disco Scott"],"Il veut remonter le moral du bureau au son de la disco."],
[3,"Dans « Moroccan Christmas », quelle poupée Dwight revend-il au marché noir ?","Princess Unicorn",["princess unicorn","princesse licorne","licorne"],["Princess Lady","Pony Glitter","Baby Belle"],"Il faisait des réserves. Meredith, pendant ce temps, prend feu."],
[3,"Comment s'appelle l'entreprise familiale que Michael et Dwight espionnent pour voler leurs clients ?","Prince Family Paper",["prince family paper","prince paper","prince"],["Staples","Lackawanna Paper","Hudson Paper"],"Michael a des remords, mais il s'en remet."]
]},
{t:"Niagara et Sabre",q:[
[1,"Où se marient Jim et Pam ?","Aux chutes du Niagara",["niagara","chutes du niagara","niagara falls"],["À Las Vegas","À Scranton","Aux Bermudes"],"Ils se marient d'abord en secret sur le bateau Maid of the Mist."],
[1,"Comment s'appelle l'entreprise qui rachète Dunder Mifflin en saison 6 ?","Sabre",["sabre","saber"],["Staples","Athlead","Wallace Corp"],"La PDG est Jo Bennett. Les imprimantes prennent feu."],
[1,"Dans « The Lover », avec qui Michael commence-t-il à sortir ?","La mère de Pam",["mere de pam","la mere de pam","helene","helene beesly","maman de pam"],["La sœur de Jan","La mère de Jim","Carol"],"Elle s'appelle Helene. Michael rompt plus tard, le jour de son anniversaire, en découvrant son âge."],
[2,"Comment s'appelle la PDG de Sabre ?","Jo Bennett",["jo bennett","jo","bennett"],["Nellie Bertram","Jan Levinson","Gabe Lewis"],"Elle a deux grands danois et un avion privé."],
[2,"Pour le Secret Santa, en qui Michael se déguise-t-il quand Phyllis lui prend le rôle de Père Noël ?","Jésus",["jesus","jésus","jesus christ"],["Un elfe","Le Grinch","Un sapin"],"Il ne supporte pas qu'on lui prenne le costume."],
[2,"Dans « Koi Pond », où tombe Michael ?","Dans un bassin de carpes koï",["bassin","carpes koi","etang","koi","bassin de carpes","bassin a carpes","koi pond"],["Dans une piscine","Dans un lac","Dans une fontaine"],"Il refuse d'admettre que c'est lui qui a mal regardé où il marchait."],
[3,"Dans « Scott's Tots », qu'avait promis Michael à des élèves il y a dix ans ?","De payer leurs études universitaires",["etudes","payer leurs etudes","frais de scolarite","universite","fac","college","etudes universitaires","la fac"],["Un voyage à Disney","Un ordinateur chacun","Un emploi chez Dunder Mifflin"],"Il leur offre des batteries d'ordinateur portable à la place."],
[3,"Quel est le prénom de la fille de Jim et Pam ?","Cecelia",["cecelia","cecilia","cece","cécilia"],["Phyllis","Pamela","Isabel"],"Le surnom de la famille : CeCe."]
]},
{t:"Classy Christmas",q:[
[1,"Comment s'appelle le réseau social de Ryan qui vous prévient par tous les moyens ?","WUPHF",["wuphf","woof","wuphf com"],["Pingr","Ryan.net","Scrantr"],"Mail, texto, Twitter, fax… et l'imprimante de bureau."],
[1,"Dans quel État Michael part-il vivre avec Holly ?","Le Colorado",["colorado","le colorado","boulder"],["La Floride","Le Nebraska","Le Texas"],"Il part à l'aéroport sans dire au revoir à tout le monde, sauf à Pam."],
[1,"Comment s'appelle le film de Michael enfin projeté devant le bureau ?","Threat Level Midnight",["threat level midnight","tlm"],["Mission Scarn","Agent Michael","Scranton Strangler"],"Le méchant s'appelle Goldenface, et c'est Jim qui le joue."],
[2,"Comment s'appelle le remplaçant de Michael joué par Will Ferrell ?","Deangelo Vickers",["deangelo","deangelo vickers","vickers","d angelo"],["Robert California","Charles Miner","Andy Bernard"],"Il ne mange pas de gâteau. Ça finit mal au basket."],
[2,"Dans « Classy Christmas », quelle bataille Dwight livre-t-il à Jim pendant tout l'épisode ?","Une bataille de boules de neige",["boules de neige","boule de neige","bataille de boules de neige","snowball","neige"],["Une bataille de pistolets à eau","Une bataille de farces","Une bataille de chants de Noël"],"Pendant ce temps, Holly revient au bureau."],
[2,"Dans quelle comédie musicale Andy joue-t-il, devant tout le bureau ?","Sweeney Todd",["sweeney todd","sweeney"],["Les Misérables","Grease","Le Fantôme de l'Opéra"],"Andy espère surtout impressionner Erin."],
[3,"Dans « Garage Sale », contre quoi Dwight échange-t-il un télescope ?","Des haricots magiques",["haricots magiques","haricots","magic beans","beans","graines magiques"],["Une boussole","Un briquet","Un boomerang"],"Le vendeur des haricots, c'est Jim."],
[3,"Comment surnomme-t-on le tueur en série qui sévit à Scranton ?","Le Scranton Strangler",["scranton strangler","strangler","etrangleur","etrangleur de scranton"],["Le Scranton Butcher","Le Lackawanna Killer","Goldenface"],"Toby fait partie du jury qui le condamne. Il doute ensuite de sa culpabilité."]
]},
{t:"Andy aux commandes",q:[
[1,"Qui devient directeur régional au début de la saison 8 ?","Andy",["andy","andy bernard","bernard"],["Dwight","Jim","Darryl"],"C'est Robert California qui le choisit."],
[1,"Comment s'appelle le nouveau PDG de Sabre, surnommé The Lizard King ?","Robert California",["robert california","california","robert"],["David Wallace","Jo Bennett","Gabe Lewis"],"Il était d'abord venu passer l'entretien pour le poste de directeur."],
[1,"Dans quel État une partie de l'équipe part-elle travailler pour lancer les magasins Sabre ?","La Floride",["floride","la floride","florida","tallahassee"],["La Californie","Le Texas","Hawaï"],"À Tallahassee. Dwight vise le poste de vice-président."],
[2,"Comment s'appelle la directrice britannique qui débarque et prend le bureau d'Andy ?","Nellie Bertram",["nellie","nellie bertram","bertram"],["Jessica","Val","Cathy"],"Elle profite d'une absence d'Andy pour s'installer à sa place."],
[2,"Quel est le prénom du fils de Jim et Pam ?","Phillip",["phillip","philip","philippe"],["Michael","Andrew","Bob"],"Angela a appelé son fils Phillip aussi. Elle accuse Pam de lui avoir volé le prénom."],
[2,"Dans « Christmas Wishes », qu'essaie de faire Andy pour chaque employé ?","Exaucer son vœu de Noël",["voeu","voeux","exaucer","souhait","souhaits","exaucer les voeux","exaucer leurs voeux","wish","wishes"],["Leur offrir une prime","Leur écrire un poème","Leur offrir une journée de congé"],"Andy veut être le meilleur patron de Noël. Ça coûte cher."],
[3,"Dans « Lotto », combien d'argent gagnent les gars de l'entrepôt au loto ?","950 000 dollars",["950000","950 000","950k","950 mille","neuf cent cinquante mille"],["1 million","500 000 dollars","2,5 millions"],"Ils démissionnent. Dwight et le bureau tentent de les remplacer."],
[3,"Quel surnom donne-t-on à Robert California ?","The Lizard King",["lizard king","le roi lezard","roi lezard","the lizard king"],["The Godfather","Big Bob","Le Requin"],"Il se présente lui-même ainsi. Personne n'ose demander pourquoi."]
]},
{t:"Le Belsnickel et la fin",q:[
[1,"Qui devient directeur régional à la fin de la série ?","Dwight",["dwight","dwight schrute","schrute"],["Jim","Andy","Darryl"],"Assistant au directeur régional pendant neuf saisons, puis enfin le patron."],
[1,"Qui Dwight épouse-t-il dans le dernier épisode ?","Angela",["angela","angela martin"],["Esther","Isabel","Nellie"],"Ils ont tous les deux creusé leur propre tombe pendant la cérémonie."],
[1,"Qui revient faire une surprise au mariage de Dwight ?","Michael",["michael","michael scott","scott"],["Ryan","Toby","Jan"],"« That's what she said » : il le dit une dernière fois."],
[2,"Dans « Dwight Christmas », quel personnage folklorique Dwight incarne-t-il ?","Le Belsnickel",["belsnickel","le belsnickel","belsnikel","pelznickel"],["Krampus","Le Père Fouettard","Saint Nicolas"],"Il juge chacun « Admirable » ou « Vilain ». Il frappe aussi avec une baguette."],
[2,"Comment s'appelle l'entreprise de marketing sportif de Jim à Philadelphie ?","Athlead",["athlead","athleap"],["SportStar","Athletix","ProSport"],"Elle sera renommée Athleap plus tard."],
[2,"Qui est le véritable père de Phillip, le fils d'Angela ?","Dwight",["dwight","dwight schrute"],["Le sénateur","Andy","Oscar"],"Angela a été mariée au sénateur Robert Lipton."],
[3,"Quelle vidéo humiliante rend Andy célèbre après son audition de chant ?","Baby Wawa",["baby wawa","wawa"],["Big Tuna Cries","Andy Fail","Here Comes Trouble"],"Il chante, il pleure, il y en a des remix."],
[3,"Quel est le titre du documentaire tourné sur le bureau ?","The Office: An American Workplace",["an american workplace","american workplace","the office an american workplace"],["The Paper People","Scranton Life","Dunder Mifflin: The Story"],"Il est diffusé sur PBS. Le bureau le regarde ensemble à la fin."]
]}
];
const LV={1:"Kevin",2:"Jim",3:"Dwight"};
const W=["#2b4c9b","#c0262d","#2f6b3a","#b8860b","#7a3f8f","#d0602a","#1f7a8c","#5b5f66","#a8324a"];
