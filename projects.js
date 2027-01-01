/* ============================================================
   LES PROJETS DYALEK : had l fichier howa li ghadi tbeddel.

   Bach tbeddel projet b khedma dyalek:
   1. 7ett tswira f dossier  images/   (matalan: images/logo-cafe.jpg)
   2. Beddel cover, title, service, intro... f chi bloc mn ta7t
   3. Dir  concept: false   ila kan projet 7a9i9i
      w f  credit  kteb m3a men w fin khdemti (ma chi darouri)

   cover i9der tkun tswira wla video sghira bla son (.mp4).
   Ila kanet video, zid  poster: "images/x.jpg"  (kayban 9bel ma tbda)

   Kol texte i9der ykun:
     "nass wa7ed"                      (nafs nass f FR w EN)
     { fr: "français", en: "english" }

   media (chno kayban ldakhel dyal projet) i9bel:
     { image: "images/x.jpg", alt: "..." }
     { video: "video/x.mp4", poster: "images/x.jpg", alt: "..." }     (9ell mn 25 Mo)
     { youtube: "ID_DYAL_VIDEO", alt: "..." }     youtube.com/watch?v=ID
     { vimeo: "ID_DYAL_VIDEO", alt: "..." }
     { page: "lab/chmicha.html", alt: "..." }
     { label: "Sport", pair: [ { image: "images/a.jpg", alt: "..." }, { image: "images/b.jpg", alt: "..." } ] }     jouj tsawer 7da ba3d
     { row: [ { image: "images/a.jpg", size: [1300, 1839], alt: "..." }, ... ] }     tsawer b nefs l'3ulu (size = 3erd, tol)

   category: l'qism fin kayban l'projet. Khasso ykun wa7ed men l'id li f CATEGORIES ta7t.

   Bach tzid projet: copier bloc kamel mn { 7ta l },
   Bach t7eyyed projet: mse7 bloc dyalo
   ============================================================ */

/* L'AQSAM: bach tbeddel smiya wla tertib dyal chi qism, beddelha hna. Qism khawi ma kaybanch.
   3 dyal les projets f kol ster: qism fih 2 w qism fih 1 kayjiw 7da ba3diyathom. */
const CATEGORIES = [
  { id: "identite", title: { fr: "Identité et graphisme", en: "Identity and graphic design" } },
  { id: "ui", title: { fr: "UI/UX design", en: "UI/UX design" } },
  { id: "video", title: { fr: "Vidéo", en: "Video" } },
  { id: "3d", title: { fr: "3D et animation", en: "3D and animation" } }
];

const PROJECTS = [

  /* ---------- IDENTITÉ ET GRAPHISME ---------- */

  {
    id: "logo",
    category: "identite",
    title: { fr: "Mon logo", en: "My logo" },
    service: { fr: "Identité visuelle", en: "Visual identity" },
    concept: false,
    credit: { fr: "Projet personnel.", en: "Personal project." },
    cover: "images/logo-vignette.jpg",
    alt: { fr: "Le logo chmicha en volume sur un mur vert : le c est un petit soleil jaune à sept rayons", en: "The chmicha logo in 3D on a green wall: the c is a small yellow sun with seven rays" },
    intro: {
      fr: "Chmicha veut dire « petit soleil » en darija. Alors le c est devenu un soleil, et le nom se suffit.",
      en: "Chmicha means “little sun” in Darija. So the c became a sun, and the name stands on its own."
    },
    media: [
      { video: "video/logo-3d.mp4", poster: "images/logo.jpg", alt: { fr: "Intro 3D de cinq secondes : le soleil s’allume dans la nuit, éclaire le nom, puis le jour se lève", en: "Five-second 3D intro: the sun lights up at night, shines on the name, then day breaks" } },
      { label: { fr: "Sept lettres, sept rayons", en: "Seven letters, seven rays" }, pair: [
        { image: "images/logo/rayons.webp", alt: { fr: "Le symbole avec une lettre du nom au bout de chaque rayon : c, h, m, i, c, h, a", en: "The symbol with one letter of the name at the tip of each ray: c, h, m, i, c, h, a" } },
        { image: "images/logo/construction.webp", alt: { fr: "Tracé du symbole : des cercles concentriques et huit directions à 45 degrés", en: "How the symbol is drawn: concentric circles and eight directions, 45 degrees apart" } }
      ] },
      { image: "images/logo/fonds.webp", alt: { fr: "Le logo sur quatre fonds : vert sombre, blanc cassé, jaune et vert émail", en: "The logo on four backgrounds: dark green, off-white, yellow and enamel green" } },
      { image: "images/logo/carte.webp", alt: { fr: "Cartes de visite posées sur un fond vert, à côté du soleil en volume", en: "Business cards on a green background, next to the sun in 3D" } },
      { label: { fr: "Le motif", en: "The pattern" }, pair: [
        { image: "images/logo/motif-clair.webp", alt: { fr: "Motif sur blanc cassé : le c tourné dans quatre sens, le soleil, le disque et l’horizon", en: "Pattern on off-white: the c turned four ways, the sun, the disc and the horizon" } },
        { image: "images/logo/motif-soleil.webp", alt: { fr: "Le même motif sur fond jaune", en: "The same pattern on yellow" } }
      ] }
    ],
    notes: [
      { title: { fr: "Les rayons", en: "The rays" }, text: { fr: "Un rayon pour chaque lettre du nom. La huitième direction reste vide : c’est l’ouverture du c, celle qui garde la lettre lisible.", en: "One ray for each letter of the name. The eighth direction stays empty: it is the opening of the c, and it keeps the letter readable." } },
      { title: { fr: "Le trait", en: "The line" }, text: { fr: "Les lettres ne viennent pas d’une police. Elles sont dessinées avec le même trait que le soleil, épais, aux bouts ronds.", en: "The letters do not come from a font. They are drawn with the same line as the sun, thick, with round ends." } },
      { title: { fr: "L’ensemble", en: "The whole" }, text: { fr: "Deux verts sombres, un jaune, et un motif fait des mêmes formes. La carte, les réseaux et ce site parlent ainsi d’une seule voix.", en: "Two dark greens, one yellow, and a pattern made of the same shapes. The card, the social posts and this site all speak with one voice." } }
    ]
  },

  {
    id: "affiches",
    category: "identite",
    title: { fr: "Mes affiches", en: "My posters" },
    service: { fr: "Affiches, Photoshop", en: "Posters, Photoshop" },
    concept: false,
    credit: { fr: "Compositions personnelles, réalisées dans Photoshop.", en: "Personal compositions, made in Photoshop." },
    cover: "images/affiches.jpg",
    alt: { fr: "Trois affiches : Present, Shadow Fire et une étoile de chrome", en: "Three posters: Present, Shadow Fire and a chrome star" },
    intro: {
      fr: "Deux affiches de film et une étoile de chrome. Trois ambiances : le feu, le soir, la nuit.",
      en: "Two film posters and a chrome star. Three moods: fire, dusk, night."
    },
    media: [
      { row: [
        { image: "images/affiches/shadow-fire.webp", size: [1300, 1839], alt: { fr: "Affiche Shadow Fire : un homme avance sur une route en flammes, une boule de feu dans la main", en: "Shadow Fire poster: a man walks down a burning road, a ball of fire in his hand" } },
        { image: "images/affiches/present.webp", size: [1300, 1734], alt: { fr: "Affiche Present, yet elsewhere : trois silhouettes sur une colline au coucher du soleil", en: "Present, yet elsewhere poster: three silhouettes on a hill at sunset" } },
        { image: "images/affiches/etoile-chrome.webp", size: [1080, 1350], alt: { fr: "Une étoile de chrome derrière une grille, sur un dégradé du noir au bleu nuit", en: "A chrome star behind a grid, on a gradient from black to midnight blue" } }
      ] }
    ],
    notes: [
      { title: "Shadow Fire", text: { fr: "Le feu éclaire tout : le titre, la route, le bord du personnage. Le décor, l’homme et la boule de feu sont des calques réunis dans une même lumière orange.", en: "Fire lights everything: the title, the road, the edge of the figure. The setting, the man and the ball of fire are layers brought together in one orange light." } },
      { title: "Present", text: { fr: "« Present, yet elsewhere » : présent, mais ailleurs. La même silhouette revient à trois tailles, dans un décor d’aplats qui se lit en une seconde.", en: "“Present, yet elsewhere”. The same silhouette comes back at three sizes, in a setting of flat shapes that reads in a second." } },
      { title: { fr: "L’étoile", en: "The star" }, text: { fr: "Une grille fine découpe l’image. Certaines cases deviennent du verre dépoli et floutent le chrome, les autres le laissent net.", en: "A thin grid cuts up the picture. Some cells turn to frosted glass and blur the chrome, the others keep it sharp." } }
    ]
  },

  {
    id: "flyers",
    category: "identite",
    title: { fr: "Huit flyers", en: "Eight flyers" },
    service: { fr: "Création graphique", en: "Graphic design" },
    concept: true,
    cover: "images/flyers.jpg",
    alt: { fr: "Un mur d’affiches : musique, cinéma, sport, glaces et surf", en: "A wall of posters: music, cinema, sport, ice pops and surf" },
    intro: {
      fr: "Quatre styles, deux affiches par style. Les événements et les marques sont inventés.",
      en: "Four styles, two posters for each. The events and brands are made up."
    },
    media: [
      { label: { fr: "Chrome", en: "Chrome" }, pair: [
        { image: "images/flyers/chrome-lil.webp", alt: { fr: "Affiche d’une nuit électronique : le mot « nuit » en arabe, en chrome bleu", en: "Poster for an electronic music night: the Arabic word for night in blue chrome" } },
        { image: "images/flyers/chrome-forme.webp", alt: { fr: "Affiche de l’exposition Forme liquide : une masse de chrome sur fond rouge", en: "Poster for the Forme liquide exhibition: a mass of chrome on red" } }
      ] },
      { label: { fr: "Produit", en: "Product" }, pair: [
        { image: "images/flyers/produit-berred.webp", alt: { fr: "Affiche Berred : trois glaces aux fruits sur fond orange", en: "Berred poster: three fruit ice pops on orange" } },
        { image: "images/flyers/produit-limoun.webp", alt: { fr: "Affiche Limoun : une canette couverte de gouttes entre des oranges et des glaçons", en: "Limoun poster: a can covered in drops among oranges and ice cubes" } }
      ] },
      { label: { fr: "Sport", en: "Sport" }, pair: [
        { image: "images/flyers/sport-koora.webp", alt: { fr: "Affiche Koora f derb : un ballon de football sous les projecteurs verts", en: "Koora f derb poster: a football under green floodlights" } },
        { image: "images/flyers/sport-3x3.webp", alt: { fr: "Affiche de basket 3x3 : le ballon au-dessus de l’anneau", en: "3x3 basketball poster: the ball above the hoop" } }
      ] },
      { label: { fr: "Illustration", en: "Illustration" }, pair: [
        { image: "images/flyers/illustration-cinema.webp", alt: { fr: "Affiche Cinéma sous les étoiles : des silhouettes devant un écran en montagne", en: "Open-air cinema poster: silhouettes facing a screen in the mountains" } },
        { image: "images/flyers/illustration-surf.webp", alt: { fr: "Affiche Mouja : un surfeur sur une grande vague devant le soleil", en: "Mouja poster: a surfer on a big wave in front of the sun" } }
      ] }
    ],
    notes: [
      { title: { fr: "La lumière", en: "The light" }, text: { fr: "Chrome, glaces, canette et ballons sont de vrais volumes éclairés en 3D. Le texte passe ensuite derrière ou devant l’objet.", en: "The chrome, ice pops, can and balls are real volumes lit in 3D. The type then goes behind or in front of the object." } },
      { title: { fr: "La lecture", en: "The reading" }, text: { fr: "Un mot se lit de loin, l’image raconte le sujet, et la date reste à sa place, en bas.", en: "One word reads from afar, the picture tells the subject, and the date stays in its place at the bottom." } },
      { title: { fr: "Le trait", en: "The drawing" }, text: { fr: "Cinéma et surf sont dessinés en aplats vectoriels, avec un grain léger, comme une sérigraphie.", en: "Cinema and surf are drawn in flat vector shapes with a light grain, like a screen print." } }
    ]
  },

  /* ---------- UI/UX DESIGN ---------- */

  {
    id: "chmicha",
    category: "ui",
    title: "chmicha",
    service: { fr: "Design d’application (UI/UX)", en: "App design (UI/UX)" },
    concept: false,
    credit: { fr: "Maquette et prototype réalisés dans Figma.", en: "Design and prototype made in Figma." },
    cover: "images/chmicha.jpg",
    alt: { fr: "Deux écrans de l’application chmicha : l’accueil et la fiche d’un pull", en: "Two screens of the chmicha app: the home page and a jumper’s page" },
    intro: {
      fr: "Une application de mode qui tient dans la main. Touchez l’écran : c’est le vrai prototype, du logo au choix de la taille.",
      en: "A fashion shop that fits in your hand. Tap the screen: this is the real prototype, from the logo to choosing a size."
    },
    media: [
      { page: "lab/chmicha.html", alt: { fr: "Prototype de l’application chmicha, à parcourir", en: "Prototype of the chmicha app, to click through" } }
    ],
    notes: [
      { title: { fr: "Le nom", en: "The name" }, text: { fr: "Chmicha, c’est le petit soleil. Il ouvre l’application, devient le logo, puis laisse toute la place aux vêtements.", en: "Chmicha means little sun. It opens the app, becomes the logo, then leaves all the room to the clothes." } },
      { title: { fr: "Le parcours", en: "The journey" }, text: { fr: "Connexion, accueil, catalogue, fiche produit, taille. Les catégories rondes et la barre du bas restent à portée du pouce.", en: "Sign in, home, catalogue, product page, size. The round categories and the bottom bar stay within reach of the thumb." } },
      { title: { fr: "Le geste", en: "The gesture" }, text: { fr: "Dans la fiche, les tenues attendent en file l’une derrière l’autre. On glisse vers le côté pour changer de modèle, vers le haut pour choisir sa taille.", en: "On the product page, outfits wait in line one behind another. Swipe sideways to change the outfit, upwards to choose a size." } }
    ]
  },

  {
    id: "design-thinking",
    category: "ui",
    title: { fr: "De l’argile au mur", en: "From clay to wall" },
    service: { fr: "Design thinking", en: "Design thinking" },
    concept: false,
    credit: { fr: "Projet de groupe, à quatre. CEDAA, Université Ibn Tofaïl, Kénitra.", en: "Group project, four people. CEDAA, Ibn Tofail University, Kenitra." },
    cover: "images/design-thinking.jpg",
    alt: { fr: "Le storyboard au crayon, avec cinq plans déjà passés en couleur", en: "The pencil storyboard, with five shots already in colour" },
    intro: {
      fr: "Les jeunes trouvent l’artisanat important, mais le connaissent mal. Comment leur montrer le geste derrière l’objet ?",
      en: "Young people find craft important, yet know little about it. How do you show them the gesture behind the object?"
    },
    media: [
      { image: "images/design-crayon-film.jpg", alt: { fr: "Quatre plans coupés en deux : le crayon à gauche, le film à droite", en: "Four shots split in two: pencil on the left, film on the right" } },
      { image: "images/design-storyboard.jpg", alt: { fr: "Storyboard complet : six scènes et quinze plans", en: "Full storyboard: six scenes and fifteen shots" } }
    ],
    notes: [
      { title: { fr: "Écouter", en: "Listening" }, text: { fr: "Vingt personnes ont répondu à notre questionnaire. 17 sur 19 citent le zellige, 5 seulement la broderie. Ce qu’elles demandent le plus : voir les techniques.", en: "Twenty people answered our survey. 17 out of 19 name zellige, only 5 name embroidery. What they ask for most: to see the techniques." } },
      { title: { fr: "Reformuler", en: "Reframing" }, text: { fr: "Notre premier énoncé contenait déjà la solution. Réécrit autour du besoin, il dit : comprendre comment l’objet est fabriqué, parce qu’on n’en voit que le résultat.", en: "Our first statement already contained the solution. Rewritten around the need, it says: understand how the object is made, because people only ever see the result." } },
      { title: { fr: "Prototyper", en: "Prototyping" }, text: { fr: "Huit idées comparées, une retenue : une capsule animée. Un storyboard de quinze plans, préparé avec l’aide d’une IA, a fixé le découpage. Le groupe a ensuite fait ses propres dessins.", en: "Eight ideas compared, one kept: an animated short. A fifteen-shot storyboard, prepared with the help of AI, set the sequence. The group then made its own drawings." } }
    ]
  },

  /* ---------- 3D ET ANIMATION ---------- */

  {
    id: "fox",
    category: "3d",
    title: "Fox",
    service: { fr: "Modélisation 3D", en: "3D modelling" },
    concept: false,
    credit: { fr: "Examen de modélisation 3D, master 1. Blender et Cycles.", en: "3D modelling exam, first year of master’s. Blender and Cycles." },
    cover: "images/fox.jpg",
    alt: { fr: "Fox, un petit renard en peluche orange, debout dans une lumière douce", en: "Fox, a small orange plush fox standing in soft light" },
    intro: {
      fr: "Un petit renard entre le cartoon et la peluche, à reconnaître au premier regard. Tournez-le : c’est le vrai modèle.",
      en: "A small fox between cartoon and plush, recognisable at first sight. Turn it around: this is the real model."
    },
    media: [
      { page: "lab/fox.html", alt: { fr: "Fox en 3D, à faire tourner", en: "Fox in 3D, to turn around" } },
      { image: "images/fox-dos.jpg", alt: { fr: "Fox vu de dos, avec sa queue touffue", en: "Fox from behind, with its bushy tail" } },
      { image: "images/fox.jpg", alt: { fr: "Rendu de Fox de trois quarts", en: "Three-quarter render of Fox" } }
    ],
    notes: [
      { title: { fr: "Le personnage", en: "The character" }, text: { fr: "Une tête plus grosse que le corps, des membres courts, quelques signes pour le visage. Les oreilles, le masque blanc et la queue suffisent à dire « renard ».", en: "A head bigger than the body, short limbs, a few marks for the face. The ears, the white mask and the tail are enough to say “fox”." } },
      { title: { fr: "La modélisation", en: "The modelling" }, text: { fr: "Chaque partie naît d’un cube. Je ne modélise qu’une moitié, le miroir fait l’autre : 285 faces au départ, près de 15 000 une fois lissées.", en: "Every part starts as a cube. I model one half and the mirror does the other: 285 faces to begin with, close to 15,000 once smoothed." } },
      { title: { fr: "Le pelage", en: "The fur" }, text: { fr: "Sept systèmes de poils courts, avec des mèches plus longues sur la queue. Quatre couleurs seulement, pour garder le personnage lisible.", en: "Seven systems of short hair, with longer tufts on the tail. Only four colours, to keep the character readable." } }
    ]
  },

  {
    id: "spritemotion",
    category: "3d",
    title: "SpriteMotion",
    service: { fr: "Application, animation 2D et IA", en: "App, 2D animation and AI" },
    concept: false,
    credit: { fr: "Projet de groupe, à quatre. Code écrit avec un assistant IA.", en: "Group project, four people. Code written with an AI assistant." },
    cover: "video/spritemotion-boucle.mp4",
    poster: "images/spritemotion.jpg",
    alt: { fr: "Le personnage démo de SpriteMotion : il marche, il saute, il court", en: "The SpriteMotion demo character: walking, jumping, running" },
    intro: {
      fr: "Une image de personnage, une phrase en darija, et il se met à marcher.",
      en: "One picture of a character, one sentence in Darija, and it starts walking."
    },
    media: [
      { page: "lab/spritemotion.html", alt: { fr: "Lecteur des animations produites par SpriteMotion", en: "Player for the animations made by SpriteMotion" } },
      { image: "images/spritemotion-app.jpg", alt: { fr: "L’application SpriteMotion : la liste des animations, la scène et les cinq images d’un saut", en: "The SpriteMotion app: list of animations, stage and the five frames of a jump" } }
    ],
    notes: [
      { title: { fr: "Le besoin", en: "The need" }, text: { fr: "À la main, une marche demande de redessiner 8 à 16 images sans que le visage ni les vêtements changent. L’application comprend la darija, l’arabe, le français et l’anglais, et exporte une vidéo ou une planche pour un jeu.", en: "By hand, a walk means redrawing 8 to 16 frames without the face or clothes changing. The app understands Darija, Arabic, French and English, and exports a video or a sprite sheet for a game." } },
      { title: { fr: "Le partage", en: "Who does what" }, text: { fr: "L’IA dessine le profil et les jambes. Le code place cinq articulations, puis bouge la tête, le corps et les bras : ces parties gardent ainsi le même dessin d’une image à l’autre.", en: "AI draws the profile and the legs. The code places five joints, then moves the head, body and arms, so those parts keep the same drawing from frame to frame." } },
      { title: { fr: "La leçon", en: "The lesson" }, text: { fr: "Un programme qui finit sans erreur n’est pas forcément une bonne animation. Un nouveau personnage reste expérimental, et c’est toujours une personne qui valide.", en: "A program that ends without errors is not always a good animation. A new character is still experimental, and a person always has the final say." } }
    ]
  },

  {
    id: "film-zellige",
    category: "3d",
    title: { fr: "Le zellige marocain", en: "Moroccan zellige" },
    service: { fr: "Animation After Effects", en: "After Effects animation" },
    concept: false,
    credit: { fr: "Projet de groupe, à quatre. Dessins du groupe.", en: "Group project, four people. Drawings by the group." },
    cover: "video/film-zellige-boucle.mp4",
    poster: "images/film-zellige.jpg",
    alt: { fr: "Extraits du film : le marteau, les pièces triées, la dernière étoile, le mur terminé", en: "Clips from the film: the hammer, the sorted pieces, the last star, the finished wall" },
    intro: {
      fr: "72 secondes pour suivre un maâlem, de l’argile pétrie au mur terminé.",
      en: "72 seconds following a master craftsman, from kneaded clay to finished wall."
    },
    media: [
      { video: "video/film-zellige.mp4", poster: "images/film-zellige.jpg", alt: { fr: "Le zellige marocain, film d’animation de 72 secondes", en: "Moroccan zellige, a 72-second animated film" } },
      { image: "images/film-calques.jpg", alt: { fr: "Un plan séparé en calques : la table, l’argile, la main gauche, la main droite", en: "One shot split into layers: the table, the clay, the left hand, the right hand" } }
    ],
    notes: [
      { title: { fr: "Le dessin", en: "The drawing" }, text: { fr: "Un trait noir épais et des taches d’aquarelle qui débordent. Le même maâlem guide les quinze plans, avec sa calotte et ses lunettes rondes.", en: "A thick black line and watercolour that spills over it. The same craftsman leads all fifteen shots, with his cap and round glasses." } },
      { title: { fr: "L’animation", en: "The animation" }, text: { fr: "Chaque plan a sa composition. La main, le marteau, l’eau et les éclats sont des calques séparés, animés un par un dans After Effects.", en: "Each shot has its own composition. The hand, the hammer, the water and the chips are separate layers, animated one by one in After Effects." } },
      { title: { fr: "Le son", en: "The sound" }, text: { fr: "Un geste, un bruit : l’argile, le crayon, le marteau, les pièces. Quand la dernière étoile trouve sa place, tout s’arrête, puis la mélodie commence.", en: "One gesture, one sound: clay, pencil, hammer, pieces. When the last star finds its place everything stops, then the melody begins." } }
    ]
  },

  /* ---------- VIDÉO ---------- */

  {
    id: "derb-cup",
    category: "video",
    title: "Derb Cup 26",
    service: { fr: "Documentaire vidéo", en: "Video documentary" },
    concept: false,
    credit: { fr: "Réalisé pendant mon stage chez Sporhouse Pro.", en: "Made during my internship at Sporhouse Pro." },
    cover: "https://i.ytimg.com/vi/Y90Vrrcdcrk/maxresdefault.jpg",
    alt: { fr: "Les vainqueurs de la Derb Cup 26 avec leur chèque géant", en: "The Derb Cup 26 winners with their giant cheque" },
    intro: {
      fr: "Le documentaire d’un tournoi de football de rue, en trois contre trois, entre Casablanca et Rabat.",
      en: "The documentary of a three-a-side street football tournament, between Casablanca and Rabat."
    },
    media: [
      { youtube: "Y90Vrrcdcrk", alt: { fr: "Derb Cup 26, le documentaire", en: "Derb Cup 26, the documentary" } }
    ],
    notes: [
      { title: { fr: "Le tournoi", en: "The tournament" }, text: { fr: "Seize équipes, deux villes, un seul vainqueur. Sporhouse Pro organise la Derb Cup pour faire grandir la culture du football de rue au Maroc.", en: "Sixteen teams, two cities, one winner. Sporhouse Pro runs the Derb Cup to grow street football culture in Morocco." } },
      { title: { fr: "Le film", en: "The film" }, text: { fr: "Un peu plus de trois minutes pour montrer les joueurs, l’intensité des matchs et l’idée derrière le projet.", en: "A little over three minutes to show the players, the intensity of the games and the idea behind the project." } }
    ]
  }

];
