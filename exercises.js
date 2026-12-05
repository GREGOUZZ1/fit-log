const exerciseAliases = {
  rdl:['romanian deadlift','soulevé de terre roumain'],
  stepup:['step-up','stepup','montée sur caisson à la poulie','cable step up','cable step-up'],
  kick:['kickback','kickback poulie','kick-back poulie','cable kickback','extension de hanche à la poulie'],
  gluteextension:['glut extension','extension fessiers','extension fessier','glute machine','kickback machine']
};

const exercises = [
  ['chest','Presse pectorale','Pectoraux','Machine',90,'Pectoraux, triceps, deltoïdes antérieurs','Règle le siège pour placer les poignées à hauteur de poitrine. Appuie le dos au dossier, pousse devant toi puis reviens lentement.'],
  ['bench','Développé couché','Pectoraux','Barre',150,'Pectoraux, triceps, deltoïdes antérieurs','Pose les pieds au sol et rapproche les omoplates. Descends la barre vers le bas des pectoraux puis repousse-la. Utilise les sécurités ou un pareur.'],
  ['incline','Développé incliné','Pectoraux','Haltères',120,'Haut des pectoraux, triceps, deltoïdes antérieurs','Incline légèrement le banc. Descends les haltères de chaque côté de la poitrine puis pousse vers le haut sans les cogner.'],
  ['fly','Pec deck','Pectoraux','Machine',60,'Pectoraux','Ajuste le siège pour placer les bras à hauteur des épaules. Garde les coudes légèrement fléchis et rapproche les poignées devant la poitrine.'],
  ['push','Pompes','Pectoraux','Poids du corps',75,'Pectoraux, triceps, abdominaux','Place les mains un peu plus larges que les épaules. Descends en gardant le corps aligné, puis repousse le sol.'],
  ['lat','Tirage vertical','Dos','Poulie',90,'Grand dorsal, biceps','Bloque les cuisses sous les coussins. Tire la barre vers le haut de la poitrine en abaissant les coudes, puis laisse remonter sous contrôle.'],
  ['row','Tirage horizontal','Dos','Poulie',90,'Grand dorsal, rhomboïdes, biceps','Garde le buste stable et tire la poignée vers le ventre. Laisse les bras se tendre sans arrondir le bas du dos.'],
  ['dbrow','Rowing unilatéral','Dos','Haltères',90,'Grand dorsal, trapèzes, biceps','Prends appui sur un banc et garde les hanches face au sol. Tire le coude vers la hanche puis redescends lentement.'],
  ['pull','Tractions assistées','Dos','Machine',120,'Grand dorsal, biceps','Place les genoux sur le support prévu. Tire les coudes vers le bas pour monter, puis redescends lentement. Plus de charge signifie plus d’assistance.'],
  ['press','Presse à cuisses','Jambes','Machine',120,'Quadriceps, fessiers','Place les pieds à largeur de hanches. Descends tant que le bassin reste au dossier, puis pousse avec le pied entier.'],
  ['squat','Squat guidé','Jambes','Machine',150,'Quadriceps, fessiers, adducteurs','Règle les butées. Garde les pieds stables, descends en orientant les genoux comme les orteils et remonte sans rebond.'],
  ['ext','Leg extension','Jambes','Machine',60,'Quadriceps','Aligne les genoux avec l’axe de la machine et place le rouleau au-dessus des chevilles. Tends les jambes puis redescends lentement.'],
  ['curl','Leg curl assis','Jambes','Machine',60,'Ischio-jambiers','Aligne les genoux sur l’axe et cale les cuisses. Ramène le rouleau sous le siège, puis relâche progressivement.'],
  ['calf','Mollets à la presse','Jambes','Machine',60,'Mollets','Place l’avant des pieds sur la plateforme avec un appui stable. Monte les talons puis redescends sous contrôle.'],
  ['rdl','RDL · Soulevé de terre roumain','Jambes','Haltères',120,'Ischio-jambiers, fessiers','Fléchis légèrement les genoux et recule les hanches. Garde les haltères près des jambes puis redresse-toi en ramenant les hanches.'],
  ['lunge','Fentes arrière','Jambes','Haltères',90,'Quadriceps, fessiers','Fais un pas en arrière, fléchis les deux genoux puis repousse avec le pied avant. Alterne les côtés.'],
  ['hip','Hip thrust','Fessiers','Machine',120,'Grand fessier, ischio-jambiers','Installe la protection sur le bassin. Pousse avec les pieds jusqu’à aligner épaules, hanches et genoux, puis redescends.'],
  ['abd','Abduction de hanches','Fessiers','Machine',60,'Moyen et petit fessiers','Assieds-toi avec le bassin stable. Écarte les genoux contre les coussins et contrôle le retour.'],
  ['gluteextension','Glute extension','Fessiers','Machine',75,'Grand fessier, ischio-jambiers','Règle l’appui pectoral, stabilise-toi sur le repose-pied et pose l’autre pied sur le plateau mobile. Pousse vers l’arrière en contractant le fessier, sans cambrer le dos ni tourner le bassin. Reviens lentement puis change de jambe.','gluteExtension'],
  ['kick','Kick back poulie · Extension de hanche','Fessiers','Poulie',60,'Grand fessier','Accroche la sangle à la cheville et tiens le montant. Recule la jambe en gardant le bassin stable puis reviens.'],
  ['shoulder','Développé épaules','Épaules','Machine',90,'Deltoïdes, triceps','Règle le siège pour partir avec les poignées près des épaules. Pousse vers le haut sans creuser le dos puis redescends.'],
  ['raise','Élévations latérales','Épaules','Haltères',60,'Deltoïdes latéraux','Soulève les bras sur les côtés, coudes souples. Arrête vers la hauteur des épaules et redescends sans élan.'],
  ['reverse','Oiseau à la machine','Épaules','Machine',60,'Deltoïdes postérieurs, rhomboïdes','Place la poitrine contre le dossier. Écarte les bras sans hausser les épaules puis reviens lentement.'],
  ['face','Face pull','Épaules','Poulie',60,'Deltoïdes postérieurs, trapèzes','Place la corde vers la hauteur des yeux. Tire les extrémités de part et d’autre du visage, puis contrôle le retour.'],
  ['bicep','Curl biceps','Bras','Haltères',60,'Biceps, brachial','Garde les coudes près du buste. Plie les bras sans balancer le corps puis redescends lentement.'],
  ['hammer','Curl marteau','Bras','Haltères',60,'Brachial, brachio-radial, biceps','Garde les paumes face à face et les poignets stables. Plie les coudes puis reviens sans élan.'],
  ['tri','Extension triceps','Bras','Poulie',60,'Triceps','Garde les coudes le long du corps. Pousse la corde vers le bas en tendant les bras puis remonte avec contrôle.'],
  ['over','Extension triceps au-dessus de la tête','Bras','Poulie',60,'Triceps','Tourne le dos à la poulie et tiens la corde derrière la tête. Tends les coudes sans bouger le haut des bras.'],
  ['crunch','Crunch à la poulie','Abdos','Poulie',60,'Grand droit','À genoux, tiens la corde près de la tête. Rapproche les côtes du bassin, puis remonte lentement.'],
  ['legraise','Relevé de genoux','Abdos','Poids du corps',60,'Abdominaux, fléchisseurs de hanche','Prends appui sur la chaise romaine. Monte les genoux en enroulant légèrement le bassin, puis redescends sans balancer.'],
  ['pallof','Pallof press','Abdos','Poulie',60,'Obliques, transverse','Place-toi de côté à la poulie. Pousse la poignée devant la poitrine sans laisser tourner le buste, puis ramène-la.']
].concat(extraExercises).map(([id,name,group,equipment,rest,muscles,how,machine]) => ({
  id,name,group,equipment,rest:Number(rest),muscles,how,machine:machine || originalMachines[id],aliases:exerciseAliases[id] || []
}));

