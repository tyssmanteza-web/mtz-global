# Activation de MTZ GLOBAL CROWN DATING

## État du dépôt
Le site statique est présent dans `dating/`. Le fichier `supabase-config.js` contient l'URL du projet et sa clé publishable (publique). Aucun secret serveur ne doit être placé dans GitHub Pages.

## Étapes à effectuer dans Supabase
1. Ouvrir le projet `drhainfzqolokaphbpkf` : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf
2. Aller dans **SQL Editor**, créer une nouvelle requête et exécuter le contenu de `supabase/dating-schema.sql`.
3. Dans **Authentication → URL Configuration**, ajouter :
   - Site URL : `https://tyssmanteza-web.github.io/mtz-global/dating/`
   - Redirect URL : `https://tyssmanteza-web.github.io/mtz-global/dating/**`
4. Dans **Authentication → Providers → Email**, décider si la confirmation d'e-mail est obligatoire et configurer le modèle d'e-mail. Vérifier l'envoi réel avant le lancement.
5. Dans **Authentication → Rate Limits / Security**, conserver les protections anti-abus et configurer CAPTCHA si disponible.
6. Tester avec deux comptes adultes de test : inscription, confirmation e-mail, connexion, profil, likes réciproques, match, lecture/envoi de messages, blocage et signalement.
7. Ne pas ouvrir publiquement tant que vérification d'âge, modération, suppression de compte/données, politique de confidentialité et conditions d'utilisation ne sont pas opérationnelles.

## Paiements automatiques
- Le lien PayPal.me actuel permet un paiement manuel ; il ne confirme pas automatiquement une commande et ne gère pas les abonnements récurrents.
- Pour automatiser les abonnements Premium/VIP, créer/valider un compte PayPal Business, une application REST dans PayPal Developer (Client ID + Secret), des plans d'abonnement, puis une Supabase Edge Function côté serveur et un webhook PayPal vérifié. Stocker le secret uniquement dans les secrets Edge Function, jamais dans le navigateur ou GitHub.
- Les paiements Cash Plus et Damane Cash personnels ne sont pas une intégration marchand automatisée. Pour le paiement marocain automatisé, obtenir un contrat marchand et les identifiants API d'un prestataire agréé (banque/acquéreur ou passerelle locale), puis développer et tester son webhook.
- Ne jamais marquer un abonnement payé sur la seule base d'une redirection navigateur ou d'une capture d'écran : attendre le webhook signé du prestataire et vérifier son état côté serveur.

## Critères de lancement
- [ ] SQL exécuté sans erreur et RLS vérifiées
- [ ] Auth e-mail et URL de redirection testées
- [ ] Deux comptes de test + match + chat validés
- [ ] Vérification d'âge, signalement, blocage et modération en place
- [ ] Mentions légales, confidentialité, conditions et suppression de compte publiées
- [ ] Compte marchand PayPal + API + webhook testés (si Premium/VIP payants)
- [ ] Prestataire marocain marchand contracté et webhook testé (si paiement local automatique)
- [ ] Sauvegarde/export de base de données configuré

**Important :** ce schéma pose les tables et politiques de base. Il ne rend pas à lui seul l'interface de likes, matchs et chat complète. Ces écrans et leurs tests restent à développer avant de déclarer l'application prête à accueillir le public.
