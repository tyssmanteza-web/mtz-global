# Activer MTZ GLOBAL CROWN DATING

Liens :
- Dating : https://tyssmanteza-web.github.io/mtz-global/dating/
- Projet Supabase : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf
- Éditeur SQL : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf/sql/new
- URL Configuration : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf/auth/url-configuration

## Avant de commencer
La clé publique publishable est déjà enregistrée dans le fichier racine `supabase-config.js`. Elle peut être utilisée dans le navigateur. Ne jamais publier une clé `sb_secret`, `service_role`, un mot de passe ou un code de vérification. Si une clé secrète a été partagée dans une conversation, révoquez-la et créez-en une nouvelle dans Supabase.

## Étape 1 — Autoriser les adresses du site
Dans Supabase > Authentication > URL Configuration :
- Site URL : `https://tyssmanteza-web.github.io/mtz-global/`
- Ajouter aux Redirect URLs :
  - `https://tyssmanteza-web.github.io/mtz-global/`
  - `https://tyssmanteza-web.github.io/mtz-global/dating/`

Enregistrer les changements.

## Étape 2 — Créer les tables
Dans SQL Editor, ouvrir une nouvelle requête. Copier le contenu complet de `dating/schema.sql`, coller, puis cliquer sur Run. Cette migration initiale est à exécuter une seule fois sur ce projet.

## Étape 3 — Appliquer les règles de sécurité
Créer une deuxième requête. Copier le contenu complet de `dating/SECURITY-SETUP.sql`, coller, puis cliquer sur Run. Vérifier que Supabase affiche une exécution réussie. Faire d'abord les essais dans un projet de test si possible.

## Étape 4 — Tester les comptes
Ouvrir Dating dans Safari, créer un compte de test avec une adresse e-mail que vous contrôlez, confirmer l'e-mail si demandé, puis essayer de se connecter et de se déconnecter. Ne pas utiliser de données personnelles d'autres personnes pendant les essais.

## Important — fonctions non encore ouvertes
Cette configuration prépare l'authentification et les tables. Elle ne suffit pas à rendre la découverte, les likes, les matchs, la messagerie, le blocage, les signalements ou les abonnements opérationnels. Ces fonctions nécessitent encore leur interface, des tests de sécurité, une modération réelle et les contrôles d'âge appropriés. La case 18+ seule n'est pas une vérification d'âge. Aucun paiement d'abonnement n'est activé.

Ne pas inviter le public à créer un vrai profil ni collecter des messages réels avant validation complète de la sécurité, de la modération, des règles d'âge et des documents légaux.
