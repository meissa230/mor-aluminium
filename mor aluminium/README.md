# MOR ALUMINIUM

Vitrine responsive en français, réalisée avec React et Vite. Le logo fourni est conservé ; les variantes claires sont dérivées de son canal alpha sans modifier le dessin.

## Démarrage

```sh
npm install
npm run dev
```

Le serveur écoute sur `0.0.0.0:5173`.

## Production

```sh
npm run build
```

Déployer le contenu de `dist/` sur un hébergement statique. Les polices et les images sont locales et optimisées.

## Fonctionnalités

- Navigation responsive et menu mobile.
- Fiches détaillées des prestations ; leur faisabilité reste à confirmer selon le projet.
- Galerie de 12 images d’inspiration, dont 9 visibles immédiatement, avec filtres et visionneuse accessible au clavier (flèches, Échap).
- Emplacement dédié aux comparaisons avant / après, sans faux exemples.
- Liens WhatsApp et téléphone vers `+221 77 862 25 80`.
- Formulaire validé : préparation d’un message et ouverture de WhatsApp. L’utilisateur doit envoyer le message dans WhatsApp ; aucun serveur de messagerie ni stockage de données n’est utilisé.
- Respect des préférences de réduction des animations.

## Personnalisation

- Contenu, prestations et galerie : `src/main.jsx`.
- Couleurs, mise en page et responsive : `src/styles.css`.
- Logo original : `uploads/image-1.png`.
- Visuels publics : `public/images/`.

Les exemples de galerie sont explicitement identifiés comme des illustrations. Ajouter uniquement les photographies personnelles réellement disponibles et remplacer les mentions d’illustration correspondantes. Le visuel principal est généré à titre illustratif. Les exemples de fenêtres, portes, inox et fabrication proviennent des recherches d’images ; vérifier les droits avant une utilisation commerciale publique et les remplacer par des photos personnelles lorsque disponibles.
