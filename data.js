const NAMES={proflexa:'PROFLEX A',proflexace:'PROFLEX ACE',proflext:'PROFLEX T'};
const M=(c,n,shape,size,colour,ref,style,nb)=>({id:c+'-'+n,concept:c,name:(NAMES[c]||c.toUpperCase())+' '+n,shape,size,colour,ref,style,imgs:Array.from({length:nb},(_,i)=>`img/${c}-${n}-${i+1}.jpg`)});

const CONCEPTS=[
{id:'retro',name:'RETRO',line:'Danish Heritage',materials:['Acier inoxydable','Acétate'],
facts:[['Ligne','Danish Heritage'],['Concept','Combiné unisexe d’inspiration vintage'],['Matières','Acier inoxydable, cercles en acétate'],['Cerclage','Complet, double pont'],['Plaquettes','Oui, en nucrel'],['Branches','150 mm, manchons en acétate'],['Détails','Trois lignes sur l’âme métallique, marquage Danish Heritage']],
s20:'Voici RETRO, de la ligne Danish Heritage. Une monture en acier avec des cercles en acétate, et un double pont qui lui donne son caractère vintage. Trois formes : carré arrondi, inspirée aviateur ou ronde. Laquelle vous ressemble ?',
s60:['RETRO est une nouveauté Prodesign, une marque danoise, dans sa ligne Danish Heritage. L’idée : un esprit vintage, traité avec la sobriété scandinave.','Regardez la construction : de l’acier inoxydable, avec des cercles en acétate. Le manchon de la branche, en acétate lui aussi, suit la forme du métal. Et sur l’âme métallique, trois lignes signent le détail.','Les trois formes partagent le même double pont. La première est un carré arrondi, la deuxième est plus grande, inspirée de l’aviateur, la troisième est ronde et plus petite.','Côté couleurs, des acétates discrets, écaille ou transparents, associés à des tons métal. On essaie ?']},
{id:'kinetic',name:'KINETIC',line:'Axiom',materials:['Titane','Acier inoxydable','Silicone'],
facts:[['Ligne','Axiom'],['Concept','Reprend la base du concept CONNECT, avec une fonction actualisée et un style plus technique'],['Matières','Face en titane, branches en acier inoxydable, embouts en silicone'],['Charnière','Flex, améliorée'],['Face','Tenon plié, signature du modèle'],['Embouts','Raccourcissables, avec des repères discrets à l’intérieur']],
s20:'Voici KINETIC, de la ligne Axiom. Une face en titane, une charnière flex et des embouts que l’on peut raccourcir pour personnaliser l’ajustement. Une monture pensée pour le mouvement et le quotidien.',
s60:['KINETIC est une nouveauté Prodesign, une marque danoise, dans sa ligne Axiom, celle des designs modernes et précis.','Regardez la face : elle est en titane, avec un tenon plié qui lui donne une allure technique. La charnière flex a été améliorée, pour le mouvement et le confort. Les branches sont en acier inoxydable, ce qui garde une construction légère et précise.','Et il y a un détail utile : les embouts en silicone peuvent être raccourcis. Des repères discrets à l’intérieur guident l’ajustement, pour l’adapter à vous.','Trois formes : une arrondie, une rectangulaire et une à double pont. Laquelle essayons-nous ?']},
{id:'lock',name:'LOCK',line:'Danish Heritage',materials:['Titane'],
facts:[['Ligne','Danish Heritage'],['Matière','Titane'],['Construction','Bicolore, lignes nettes ; le haut et le bas semblent s’emboîter et dessinent un « L » horizontal'],['Branches','Profil fin, dans la continuité de la face'],['Détail','Vis de cerclage dissimulée sous le tenon']],
s20:'Voici LOCK, de la ligne Danish Heritage. Une monture en titane, en deux tons : le haut et le bas semblent s’emboîter. Un dessin net, et une finition où la technique ne se voit pas.',
s60:['LOCK est un concept en titane de Prodesign, dans sa ligne Danish Heritage.','Regardez la face : deux tons qui se répondent. Le haut et le bas paraissent verrouillés l’un dans l’autre, d’où son nom, et forment un L horizontal. Le contraste est là, sans couper le visage.','La branche est fine et prolonge directement la face. Même la vis de cerclage est cachée sous le tenon.','On essaie ?']},
{id:'block',name:'BLOCK',line:'Axiom',materials:['Acétate'],
facts:[['Ligne','Axiom'],['Concept','Concept masculin, acétate épais et charnière métal massive'],['Matière','Acétate'],['Forme','Rectangulaire aux proportions équilibrées, pont marqué'],['Coloris','Tons terreux, ton sur ton, brillants et mats, transparents et dégradés']],
s20:'Voici BLOCK, de la ligne Axiom. Un concept masculin en acétate épais, ancré par une charnière métal massive. Une forme rectangulaire, un pont marqué, des tons terreux.',
s60:['BLOCK est un concept masculin de Prodesign, dans sa ligne Axiom : de l’acétate épais associé au métal.','Regardez la face : une forme rectangulaire bien proportionnée, avec un pont marqué qui lui donne du poids. La charnière en métal est massive : elle apporte la structure, et on la sent sous les doigts.','Côté couleurs, des tons terreux, ton sur ton, brillants ou mats, transparents ou en dégradé. Deux tailles : 55-17 et 52-17. On essaie ?']},
{id:'exact',name:'EXACT',line:'Axiom',materials:['Titane'],
facts:[['Ligne','Axiom'],['Concept','Titane intégral, taillé dans un seul bloc'],['Matière','Titane'],['Détail','Le haut, le bas et la branche s’alignent, avec un accent de trois tons'],['Formes','Un panto unisexe et un rectangulaire'],['Face','Fine, avec assez de profondeur pour les verres forts']],
s20:'Voici EXACT, de la ligne Axiom. Du titane taillé dans un seul bloc, avec un détail précis : là où le haut, le bas et la branche se rejoignent, parfaitement alignés. Fin de face, assez profond pour des verres forts.',
s60:['EXACT est un concept entièrement en titane, dans la ligne Axiom.','Chaque monture est taillée dans un seul bloc de titane : de la solidité, de la légèreté et une géométrie exacte.','Regardez l’endroit où le haut, le bas et la branche se rejoignent : l’alignement est parfait, avec un fin accent de trois tons.','Deux formes : un panto unisexe et un rectangulaire. Fines de face, elles ont assez de profondeur pour loger discrètement des verres plus forts. On essaie ?']},
{id:'mech',name:'MECH',line:'Axiom',materials:['Acétate'],
facts:[['Ligne','Axiom'],['Concept','Concept masculin en acétate, au langage technique'],['Matière','Acétate'],['Charnière','Sans vis, conçue par Prodesign'],['Détails','Points Prodesign fraisés dans le métal ; fraisage de l’acétate repris dans la charnière']],
s20:'Voici MECH, de la ligne Axiom. Un acétate masculin à l’esprit technique, avec une charnière sans vis conçue par Prodesign. Les points Prodesign sont fraisés dans le métal.',
s60:['MECH est un concept masculin en acétate, dans la ligne Axiom, au langage technique.','Regardez la charnière : sans vis, conçue par Prodesign, elle donne à la monture un caractère mécanique net. Les points Prodesign y sont fraisés, à l’extérieur du métal.','Le fraisage du haut et du bas de l’acétate se répète dans la charnière : les matières se répondent avec précision. Trois tailles : 53, 57 et 55. On essaie ?']},
{id:'proflexa',name:'PROFLEX A',line:'Axiom',materials:['Acétate','Titane'],
facts:[['Ligne','Axiom'],['Concept','Évolution du concept PROFLEX'],['Matières','Acétate et titane flexible, en une forme fluide'],['Branches','Zones lamellaires en titane bêta, pour un léger flex'],['Finitions','Mates, couleurs ton sur ton'],['Formes','Des pantos doux aux rectangles classiques']],
s20:'Voici PROFLEX A, de la ligne Axiom. De l’acétate franc et du titane souple, réunis en une seule forme fluide. Les branches ont des zones lamellaires en titane qui apportent un léger flex.',
s60:['PROFLEX A est une évolution audacieuse du concept PROFLEX, dans la ligne Axiom.','Deux matières se rejoignent : l’acétate et le titane flexible, dans une transition propre et sculpturale. Le contraste devient harmonie.','Les branches portent des zones lamellaires en titane, pour un flex discret et dynamique. Finitions mates et couleurs ton sur ton unissent la face et la branche. Quatre formes, des pantos doux aux rectangles classiques. On essaie ?']},
{id:'proflexace',name:'PROFLEX ACE',line:'Axiom',materials:['Acétate','Titane'],
facts:[['Ligne','Axiom'],['Matière','Acétate, acétates transparents sobres'],['Branche','Zone flex en titane'],['PROFLEX ACE 4','Rond à dessus aplati'],['PROFLEX ACE 5','Rectangle']],
s20:'Voici PROFLEX ACE, de la ligne Axiom. Des acétates transparents sobres, et une branche à zone flex en titane. Un rond à dessus aplati, ou un rectangle net.',
s60:['PROFLEX ACE est un concept en acétate, dans la ligne Axiom, avec la branche à zone flex en titane pour signature.','Deux formes récentes : un rond à dessus aplati, qui se démarque, et un rectangle net, au trait Prodesign.','Les acétates transparents restent discrets, pour laisser la zone flex en titane au premier plan : elle apporte mouvement, confort et un aspect technique soigné. On essaie ?']},
{id:'proflext',name:'PROFLEX T',line:'Axiom',materials:['Titane'],
facts:[['Ligne','Axiom'],['Concept','Évolution du concept PROFLEX'],['Matière','Titane'],['Face','En titane, aux angles vifs'],['Branches','Titane bêta gravé d’une facette diagonale, zone flex'],['Finition','Entièrement mate, coloris IP profonds']],
s20:'Voici PROFLEX T, de la ligne Axiom. Une face en titane aux angles vifs, et des branches en titane bêta gravées d’une facette en diagonale, avec zone flex.',
s60:['PROFLEX T est une évolution de PROFLEX, dans la ligne Axiom : plus de force et plus de caractère.','Face en titane aux angles nets, branches en titane bêta découpées avec précision, gravées d’une facette diagonale. Les angles se prolongent jusqu’au tenon : la transition entre la face et la branche est fluide.','Finition entièrement mate pour souligner les coupes, avec des couleurs profondes en placage IP. Les branches à zone flex apportent légèreté et souplesse durable. Trois formes. On essaie ?']}
];

const MODELS=[
M('lock',1,'','','Code 4031 (nom à confirmer)','','',1),
M('lock',2,'','','Code 4921 (nom à confirmer)','','',3),
M('lock',4,'','','Code 5031 (nom à confirmer)','','',2),
M('retro',1,'Carré arrondi','53-20, branches 150 mm','Champagne clair transparent (1515)','14015 · 9199','Unisexe',5),
M('retro',2,'Grande, inspirée aviateur','56-19, branches 150 mm','Écaille foncé (5634)','14016 · 9200','Unisexe',5),
M('retro',3,'Ronde, plus petite','50-20, branches 150 mm','Champagne clair transparent (1515)','14017 · 9201','Unisexe',5),
M('kinetic',1,'Arrondie, haut aplati','','Rouge moyen mat (4021)','9320','Unisexe',6),
M('kinetic',2,'Rectangulaire','','Brun foncé mat (5031)','9330','Masculin',6),
M('kinetic',3,'Rectangulaire à double pont','','Noir foncé mat (6031)','9400','Masculin',6),
M('block',2,'','55-17, branches 155 mm','Brun dégradé transparent (5045)','4874','Masculin',3),
M('block',3,'','52-17, branches 145 mm','Havane (brun) foncé brillant (5532)','8929','Masculin',3),
M('exact',1,'','49-20, branches 150 mm','Noir foncé mat (6031)','9042','Unisexe',3),
M('exact',2,'','56-16, branches 150 mm','Rouge foncé mat (4031)','9043','Masculin',3),
M('exact',3,'','52-20, branches 150 mm','Or foncé mat (2031)','9210','Unisexe',3),
M('exact',4,'','54-17, branches 150 mm','Jaune moyen mat (2521)','9219','Masculin',3),
M('mech',2,'','53-15, branches 145 mm','Havane (brun) moyen brillant (5522)','8819','Masculin',3),
M('mech',3,'','57-17, branches 150 mm','Havane (brun) clair mat (5511)','8820','Masculin',3),
M('mech',4,'','55-16, branches 145 mm','Havane (brun) moyen mat (5521)','9198','Masculin',3),
M('proflexa',1,'','50-20, branches 140 mm','Havane (brun) moyen demi (5524)','9045','Unisexe',3),
M('proflexa',2,'','52-20, branches 145 mm','Noir foncé mat (6031)','9046','Unisexe',3),
M('proflexa',3,'','53-17, branches 145 mm','Brun clair transparent (5015)','9047','Masculin',3),
M('proflexa',4,'','55-17, branches 150 mm','Brun moyen transparent (5025)','9048','Masculin',3),
M('proflexace',1,'','49-20, branches 145 mm','Havane (brun) moyen demi (5524)','8724','Unisexe',3),
M('proflexace',2,'','54-17, branches 150 mm','Brun moyen transparent (5025)','8725','Masculin',3),
M('proflexace',4,'Rond à dessus aplati','51-20, branches 145 mm','Havane (brun) moyen brillant (5522)','8927','Unisexe',3),
M('proflexace',5,'Rectangle','52-18, branches 145 mm','Brun moyen transparent (5025)','8928','Masculin',3),
M('proflext',1,'','53-21, branches 150 mm','Noir foncé mat (6031)','8948','Unisexe',3),
M('proflext',2,'','53-16, branches 150 mm','Anthracite foncé mat (6631)','8949','Masculin',3),
M('proflext',3,'','57-16, branches 155 mm','Noir foncé mat (6031)','8950','Masculin',3)
];

const BRAND={
facts:['Fondée en 1973 à Aarhus, au Danemark','Une marque de Design Eyewear Group','Plateforme de marque : « As you are » (lancée avec la collection de juillet 2026)','Idée directrice : la monture s’adapte à la personne, et non l’inverse','Essential : les essentiels pour tous','Danish Heritage : un style urbain nordique','Axiom : des designs modernes et précis'],
s20:'Prodesign est une marque de lunettes danoise, née à Aarhus en 1973. Son idée est simple : ce n’est pas à vous de vous adapter à la monture, c’est à elle de vous convenir. Du design danois, fonctionnel et précis.',
s60:['Prodesign est née à Aarhus, au Danemark, en 1973. Plus de cinquante ans à dessiner des lunettes avec une même conviction : un bon design travaille avec vous, pas contre vous.','Aujourd’hui, la marque le résume en trois mots : « As you are ». Telle que vous êtes, tel que vous êtes. On ne cherche pas à vous transformer, mais à trouver la monture qui vous va.','Vous la retrouvez dans trois lignes. Essential, pour les essentiels de tous les jours. Danish Heritage, pour un style urbain et nordique. Et Axiom, pour des designs modernes et précis.','Le résultat : des lignes nettes, des détails soignés et des montures pensées pour la vraie vie. Voulez-vous en essayer une ?']
};

// q: question ; p: produit ; a: argument ; m: en magasin ; k: mots-clés
const FAQ=[
{q:'Quels sont les arguments techniques de KINETIC ?',p:'Face en titane à tenon plié, charnière flex améliorée, branches en inox, embouts en silicone raccourcissables.',a:'Une monture qui accompagne le mouvement et dont l’ajustement se personnalise.',m:'La charnière suit vos gestes, et nous pouvons ajuster la longueur des embouts.',k:['kinetic','technique','charniere','flex','embout','titane']},
{q:'Comment expliquer la conception de RETRO ?',p:'Acier inoxydable, cercles et manchons en acétate, double pont.',a:'Un esprit vintage dans une ligne scandinave sobre.',m:'Le métal donne la structure, l’acétate apporte la couleur.',k:['retro','conception','double pont','vintage']},
{q:'Comment justifier le positionnement tarifaire de Prodesign ?',p:'Marque danoise fondée en 1973 ; titane, acier inoxydable, acétate ; détails propres à chaque modèle.',a:'Parler de conception et de détails concrets, avant de parler prix.',m:'Prenez-la en main : je vous montre ce qui la distingue.',k:['prix','tarif','cher','justifier','budget']},
{q:'« J’hésite, c’est trop voyant. »',a:'Proposer un coloris transparent ou sobre de la même forme.',m:'Essayons la même forme dans un ton plus discret.',k:['voyant','hesite','discret','ose','trop']},
{q:'Comment présenter Prodesign face à une autre marque ?',a:'Ne pas comparer ni dénigrer ; montrer les constructions et les détails.',m:'Je vous montre ce que Prodesign a travaillé sur celle-ci.',k:['concurren','autre marque','comparer','face a']}
];

// [question, réponses, index de la bonne réponse]
const QUIZ=[
['En quelle année Prodesign a-t-elle été fondée ?',['1963','1973','1993'],1],
['Dans quelle ville ?',['Copenhague','Aarhus','Odense'],1],
['Quelle est la plateforme de marque ?',['As you are','Be yourself','Pure design'],0],
['Qu’est-ce qui réunit les trois formes RETRO ?',['Une charnière flex','Le double pont','Le titane'],1],
['Quelles matières composent RETRO ?',['Titane seul','Acier inoxydable et acétate','Acétate seul'],1],
['De quoi est faite la face de KINETIC ?',['Acétate','Acier','Titane'],2],
['Que peut-on raccourcir sur KINETIC ?',['Les embouts','Les plaquettes','Le pont'],0],
['De quel concept KINETIC reprend-il la base ?',['CONNECT','AURA','SOL'],0]
];
const RETENIR=['Prodesign : design danois, Aarhus, 1973, « As you are »','RETRO (Danish Heritage) : acier et acétate, double pont, trois formes unisexes','KINETIC (Axiom) : titane, charnière flex, embouts raccourcissables, trois formes','Ne jamais annoncer un prix, une taille ou une garantie non confirmés'];

const SOURCES=[['Site officiel Prodesign','https://www.prodesigndenmark.com/'],['À propos de Prodesign','https://www.prodesigndenmark.com/about-us'],['Design Eyewear Group, Prodesign','https://designeyeweargroup.com/en/brands/prodesign-denmark'],['Communiqué « As you are »','https://www.mynewsdesk.com/design-eyewear-group/pressreleases/prodesign-as-you-are-3458408']];
