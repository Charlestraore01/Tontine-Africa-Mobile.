# Tontine Africa Mobile

Projet Android TWA (Trusted Web Activity) séparé de la PWA Tontine Africa existante.

## Cible de test
- PWA de staging : https://tontine-africa-staging.charlestraore581.workers.dev
- Point d'entrée : /app
- Manifeste : /manifest.webmanifest
- Application affichée : Tontine Africa Mobile

**Sécurité :** ce dépôt ne contient aucun secret, token Telegram, mot de passe, clé Cloudflare ou donnée utilisateur. Il ne modifie pas la PWA ni la base de données de production.

## État actuel
Ce dépôt contient le socle de préparation et de validation. Il ne constitue pas encore un APK certifié prêt à distribuer. La génération de l'APK/AAB, la signature durable et la validation Digital Asset Links exigent des étapes distinctes décrites dans `docs/RELEASE.md`.

## Préparer l'environnement
Node.js 20 ou supérieur et Java/Android SDK sont nécessaires. Dans un terminal Codespaces :

```bash
npm install
npm run doctor
npm run twa:init
```

La commande d'initialisation Bubblewrap lit le manifeste du site de staging et génère la configuration Android locale. Ne publiez pas de fichier de signature ni de secret dans Git.

## iPhone
Sur iPhone, la version actuelle reste la PWA : ouvrir le site dans Safari, toucher Partager, puis « Sur l’écran d’accueil ». Un binaire iOS natif nécessiterait un projet Apple séparé, Xcode/macOS et les certificats Apple.

Voir `docs/RELEASE.md` avant toute diffusion.
