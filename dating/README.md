# MTZ GLOBAL CROWN DATING — guide rapide

## Ouvrir le site sur iPhone
1. Ouvrir https://tyssmanteza-web.github.io/mtz-global/dating/ dans Safari.
2. Toucher le bouton Partager.
3. Choisir « Sur l'écran d'accueil » puis « Ajouter ».
4. L'icône Crown Dating apparaît sur l'écran d'accueil. C'est une application web installable (PWA), pas encore une application publiée sur App Store ou Google Play.

## Liens d'activation
- Projet Supabase : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf
- Éditeur SQL : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf/sql/new
- URL Configuration : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf/auth/url-configuration
- Guide étape par étape : [ACTIVATION-GUIDE.md](ACTIVATION-GUIDE.md)

## Configuration actuelle
La clé publique publishable Supabase est déjà enregistrée dans le fichier racine `supabase-config.js`. Ne jamais y mettre une clé secrète `sb_secret` ou `service_role`. Toute clé secrète partagée doit être révoquée et remplacée.

## Étapes restantes
1. Dans Supabase Authentication > URL Configuration, ajouter les URL du site et de Dating indiquées dans le guide.
2. Exécuter `dating/schema.sql` une seule fois dans SQL Editor.
3. Exécuter `dating/SECURITY-SETUP.sql` ensuite, puis contrôler les résultats.
4. Tester inscription, confirmation e-mail, connexion et déconnexion avec un compte de test.
5. Développer et tester l'interface de découverte, likes, matchs, messagerie, blocage et signalement avant lancement public.
6. Mettre en place une vraie vérification d'âge, une modération, les documents légaux et les procédures de suppression des données.

## État réel
La page vitrine, la navigation, la base PWA, la clé publique client et l'interface de compte sont préparées. L'authentification ne sera réellement validée qu'après configuration des URL, exécution du SQL et tests. Les matchs, la messagerie et les paiements ne sont pas encore prêts pour la production.

## Prix indicatifs
- Gratuit : £0
- Premium : £4.99/mois
- VIP : £9.99/mois
Aucun paiement d'abonnement n'est actif.
