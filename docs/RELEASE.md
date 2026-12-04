# Procédure de livraison Android

## Préconditions
1. Le manifeste public de staging doit répondre en HTTP 200.
2. Il doit annoncer au minimum un nom, un start_url/scope cohérents et des icônes adaptées à Android (PNG 192x192 et 512x512 recommandés).
3. La PWA doit fonctionner dans Chrome Android avant son emballage.
4. Le nom de paquet Android doit être unique et stable.

## Initialisation
Dans Codespaces, depuis la racine :
```bash
npm install
npm run doctor
npm run twa:init
```
Bubblewrap peut demander le nom du paquet, les couleurs, les icônes et les informations de signature. Vérifier chaque valeur avant validation. Le projet Android généré est local à l'environnement.

## Construction
Après initialisation et contrôle du fichier de configuration :
```bash
npm run twa:build
```
Le résultat doit être signé. Conserver le keystore et ses mots de passe hors du dépôt, dans un coffre sécurisé. Ne jamais les committer ni les envoyer dans une conversation.

## Vérifications obligatoires avant diffusion
- Installer l'APK sur un appareil Android réel.
- Tester création de compte, connexion, déconnexion, invitation, adhésion/approbation, tontine, cotisations, opérations et notifications réellement disponibles.
- Vérifier les pertes de réseau et la reprise.
- Confirmer que l'application utilise le staging pendant les tests.
- Configurer `/.well-known/assetlinks.json` sur le même domaine que la PWA avec le package Android exact et l'empreinte SHA-256 du certificat de signature. Sans correspondance, l'expérience TWA peut afficher l'interface du navigateur.
- Refaire le test après chaque changement de certificat ou de domaine.

## Production
La migration du staging vers la production nécessite une validation explicite, une vérification des données et une nouvelle validation Digital Asset Links. Ce dépôt ne déploie rien sur Cloudflare et ne touche pas la base de production.

## iPhone
L'installation iPhone actuelle est la PWA via Safari > Partager > Sur l'écran d'accueil. Une application iOS native distribuée par App Store est un chantier séparé nécessitant Xcode/macOS et un compte Apple Developer.
