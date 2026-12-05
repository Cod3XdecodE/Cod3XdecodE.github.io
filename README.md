# cod3xdecode.github.io

Site perso de **CodeXdecodE**. HTML, CSS et JS purs, sans dépendances, publié avec GitHub Pages.

| Adresse | Contenu |
|---|---|
| `/` | Le site, ambiance hacker / mystère (`index.html`) |
| `/choix.html` | Page de choix entre les deux mondes (depuis le bouton « entrée » de l'accueil) |
| `/reveil.html` | Monde 1 — LE RÉVEIL (rouge) : complots, mystères, réflexion |
| `/machine.html` | Monde 2 — LA MACHINE (cyan) : hacking éthique, OSINT, menaces, outils |
| `/projets.html` | Index complet + recherche globale |
| `/killuminati.html` | Dossiers sensibles : faits établis / théories / verdict, avec sources |
| `/non-identifie.html` | Extraterrestres et ovnis : affaires, enquêtes officielles, science, théories |
| `/reflexion.html` | RÉFLEXION : biais cognitifs, outils de pensée, vérifier une info, grands textes, vie privée |
| `/traque.html` | Dossier T-01 LA TRAQUE : courtiers en données, pistage, dark patterns, algorithmes, deepfakes (faits sourcés) |
| `/outils.html` | Boîte à outils de hacking éthique (encodeur, hash, mots de passe, JWT, réseau, regex), 100 % dans le navigateur |
| `/osint.html` | OSINT : renseignement en sources ouvertes (principe, méthode, outils, ton empreinte) |
| `/menaces.html` | MENACES : les grandes familles d'attaques, en mode défensif (phishing, OTP, carding, dorking, dumping, flux) |
| `/miroir.html` | MIROIR : ce que le navigateur révèle (appareil, comportement, empreinte), calculé en local |
| `/terrain.html` | LE TERRAIN : mini-CTF de 9 défis ; drapeaux vérifiés par SHA-256, progression dans le stockage local |
| `/ressources.html` | Cadre légal, entraînement, parcours, OWASP Top 10, outils des pros |
| `/glossaire.html` | Glossaire (accepte `?q=terme`) |
| `/archives.html` | Autres dossiers (Epstein, MK-Ultra, JFK, la Lune…) |
| `/superpredateur.html` | Dossier H-01 : Homo sapiens (origine, cerveau, corps, domination, stoned ape theory) |
| `/hellofriend/` | Alias qui renvoie vers `/` |

`404.html` renvoie les anciennes adresses et les variantes (`/hello friend`, `/hellofriend.mov`, `/friend`…) vers le site.

## Secrets

- Cliquer 3 fois sur l'œil, ou taper `decode` au clavier.
- **Terminal caché** : appui long sur l'œil, ou taper `help` au clavier.
  Énigme : `ls -a` → `cat .trace` → `bin …` + `rot13 …` → `decrypt vault.enc <clé>`.
- Terminal : `cat notes.txt` (la voix du site), `open miroir`, `open terrain`. Les chuchotements de l'accueil tournent (`#hint`).
- Intro : après le chargement vert, le clip muet NULL//SIGNAL (`video/null-signal-9x16.mp4` sur mobile, `-16x9` sur écran large). Bouton [ passer ], touche Échap. Sauté si retour (#in) ou animations réduites.
- CTF : les drapeaux sont dans `terrain.html` (commentaire), `robots.txt`, les EXIF de `img/ctf/vacances.jpg`, la console, etc. Ne pas les retirer.
  Le message de `vault.enc` est vraiment chiffré (AES-GCM, clé dérivée PBKDF2) : la clé n'est pas dans le code.

## Modifier

- Dossiers : tableau `PROJECTS` en haut du script de `projets.html`
- Killuminati : tableau `DOSSIERS` en haut du script de `killuminati.html` (garder les faits sourcés séparés des théories)

## Images

Les photos de `img/k/` et `img/sp/` viennent de Wikimedia Commons (domaine public ou licences Creative Commons). L'auteur et la licence de chaque image sont affichés sous chaque dossier (tableau `CREDITS` dans `killuminati.html`). L'illustration `img/sp/sa-hero.webp` est une création originale.

## Recherche

La page `projets.html` contient un index de tout le site (`const INDEX`), généré à partir des pages. À régénérer quand on ajoute du contenu.

## Vie privée et sécurité

- **Aucune requête vers des tiers** : les polices (VT323, JetBrains Mono, licence SIL OFL) sont hébergées dans `fonts/`.
- **Content-Security-Policy** (balise `<meta>` dans chaque page) : le navigateur n'accepte que les ressources du site lui-même.
- **Aucun référent** (`<meta name="referrer" content="no-referrer">` et `rel="noopener noreferrer"`) : les sites liés ne savent pas d'où vient le visiteur.

## Partage, hors ligne, discrétion

- **Aperçu de partage** : `img/og.jpg` (1200×630) + balises Open Graph / Twitter sur chaque page.
- **PWA** : `site.webmanifest`, `sw.js` (hors ligne), icônes `img/icon-*.png`. Le site s'installe sur l'écran d'accueil.
- **robots.txt** : désindexation (le site n'a pas vocation à être référencé).
- **.well-known/security.txt** : contact pour signaler une faille.
- **Nettoyeur de métadonnées** : onglet dans `outils.html`, retire l'EXIF (dont le GPS) côté navigateur.
