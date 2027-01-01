# chmicha

Portfolio d’Ahmed Elmahfoud Chmicha : https://ahmedelmahfoud.github.io/chmicha/

Site statique en HTML, CSS et JavaScript, avec une scène 3D en Three.js. Aucune installation : ouvrir `index.html` suffit.

| Fichier | Contenu |
| --- | --- |
| `projects.js` | Les catégories et les projets : titres, textes, images, vidéos |
| `index.html` | Les autres textes, en français, avec l'anglais dans `data-en` |
| `style.css` | Les couleurs, en haut du fichier, et la mise en page |
| `scene.js` | La scène 3D |
| `images/` | Les images des projets |
| `video/` | Les films et les boucles de couverture |
| `lab/fox.html` | Le renard en 3D (maillage dans `lab/fox-data.js`) |
| `lab/spritemotion.html` | Le lecteur des animations SpriteMotion |
| `lab/chmicha.html` | Le prototype de l'application chmicha (écrans dans `images/chmicha/`) |
| `images/logo/` | Mon logo : tracé, fonds, carte et motif |
| `images/affiches/` | Mes affiches Photoshop |
| `images/flyers/` | Les huit flyers concept |

## Remplacer un projet

1. Mettre l'image dans `images/`, idéalement en 1600 × 1200 et sous 500 Ko.
2. Dans `projects.js`, changer `cover`, `title`, `service`, `intro` et `notes`.
3. Choisir sa `category`, parmi celles de `CATEGORIES` en haut du même fichier.
4. Passer `concept` à `false` pour un travail réel, et préciser le cadre dans `credit`.

Une vidéo longue se met sur YouTube ou Vimeo, puis son identifiant dans `media` : `{ youtube: "ID" }`.
