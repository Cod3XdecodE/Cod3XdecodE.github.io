# hellofriend.mov

Portfolio statique (HTML / CSS / JS, sans dépendances), prêt pour **GitHub Pages**.

## Personnaliser

| Quoi | Où |
|---|---|
| Nom, présentation, ville, email, réseaux | `index.html` |
| Liste des projets | `assets/projects.js` |
| Couleurs (accent rouge, fond…) | variables `:root` dans `assets/style.css` |
| Images | dépose-les dans `assets/img/` et référence-les dans `projects.js` |

Pour une vidéo YouTube : `video: "https://www.youtube.com/embed/ID_DE_LA_VIDEO"`.

## Voir en local

Ouvre `index.html` dans ton navigateur, ou :

```bash
python3 -m http.server 8000
```

## Mettre en ligne

1. Fusionne ce code sur la branche `main`.
2. Sur GitHub : **Settings → Pages → Source : GitHub Actions**.
3. Le workflow `.github/workflows/pages.yml` publie le site à chaque push sur `main`.

Le site sera disponible sur `https://<ton-pseudo>.github.io/hellofriend.mov/`.
