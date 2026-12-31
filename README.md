# MTZ GLOBAL — kit de lancement mis à jour

## Contenu
- `index.html` : site vitrine français, responsive, avec contact e-mail et bouton WhatsApp temporaire configuré avec le numéro marocain de contact fourni par le propriétaire ; à remplacer lorsqu’un numéro professionnel dédié sera prêt.
- `styles.css` : design.
- `script.js` : formulaire e-mail et configuration du bouton WhatsApp.
- `GESTION-MTZ.md` : procédure de gestion, offres et plan de lancement.
- `PAGE-RESEAUX-SOCIAUX.md` : bio et publications prêtes pour Facebook/Instagram, plus étapes de création.
- `SUIVI-CLIENTS.csv` : modèle de suivi des prospects.

## Activer WhatsApp sur le site
Le bouton WhatsApp utilise actuellement le numéro marocain temporaire fourni par le propriétaire. Pour le remplacer plus tard, modifier `WHATSAPP_NUMBER` dans `script.js` (chiffres uniquement, sans `+`, espaces ni tirets). Le formulaire e-mail ouvre une demande préremplie vers `tyssmanteza@gmail.com`.

## Prévisualiser
Ouvrir `index.html` dans Chrome, Firefox ou Edge.

## Mise en ligne
Le site n'est pas encore publié. Pour le publier, créer un compte chez un hébergeur statique (par exemple Netlify, GitHub Pages ou Cloudflare Pages), puis importer le dossier `mtz_global`. Choisir un domaine après vérification de sa disponibilité. Aucun mot de passe ni moyen de paiement n'est inclus.

## État des fonctions
- Site vitrine : prêt pour prévisualisation et déploiement.
- WhatsApp : lien temporaire configuré ; remplacer le numéro après acquisition et vérification du numéro professionnel.
- Facebook/Instagram : textes et procédure préparés ; les pages ne sont pas créées automatiquement.
- Paiements : Cash Plus Payment et Damane Pay Pro ne sont pas activés. Cash Plus Payment demande un contrat marchand et une intégration API ; Damane Pay Pro nécessite l'ouverture d'un compte professionnel en agence. Aucun numéro de carte, date d'expiration ou code de sécurité n'est stocké dans ce kit.


## Moyens de paiement
- Maroc : Cash Plus et Damane Cash, instructions communiquées au client en privé après confirmation de la prestation.
- International : PayPal, contact via tyssmanteza@gmail.com. Il ne s'agit pas encore d'un lien PayPal.Me ni d'un paiement en ligne automatisé.
- Ne jamais publier de RIB, numéro de carte, date d'expiration, CVV, code PIN ou code OTP dans le site.
