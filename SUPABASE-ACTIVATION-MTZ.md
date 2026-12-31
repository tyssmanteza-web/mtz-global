# MTZ GLOBAL CROWN — activation Supabase

## Projet
- URL du projet : https://drhainfzqolokaphbpkf.supabase.co
- Site : https://tyssmanteza-web.github.io/mtz-global/
- Dépôt GitHub : tyssmanteza-web/mtz-global

## Ce qui a été ajouté
- Section « Espace client » sur la page d'accueil.
- Interface de création de compte, connexion et demande de réinitialisation.
- Client Supabase JS v2 chargé depuis esm.sh.
- Configuration publique séparée dans supabase-config.js.

## Étape indispensable à faire par le propriétaire
1. Dans Supabase, ouvrir Project Settings > API Keys (ou Data API selon l'interface).
2. Copier uniquement la clé publique « publishable » ou la clé « anon » legacy.
3. Dans GitHub, ouvrir supabase-config.js et remplacer COLLER_ICI_LA_CLE_PUBLISHABLE_OU_ANON par cette clé.
4. Dans Supabase > Authentication > URL Configuration, définir Site URL sur https://tyssmanteza-web.github.io/mtz-global/ et ajouter cette même URL dans Redirect URLs.
5. Dans Authentication > Providers, vérifier que Email est activé. Garder la confirmation d'e-mail activée pour la sécurité.
6. Attendre le déploiement GitHub Pages puis tester inscription, confirmation e-mail, connexion et réinitialisation.

Ne jamais publier la clé service_role, un mot de passe de base de données ou un secret API dans GitHub ou dans le navigateur. La clé publishable/anon est conçue pour le navigateur, mais elle doit être protégée par des politiques RLS sur toutes les tables.

## Ce qui n'est PAS encore activé
- La clé publique n'a pas été fournie au fichier de configuration : les boutons restent volontairement désactivés.
- Aucune table de commandes ni politique RLS n'est encore installée.
- Aucun tableau de bord client / historique / téléchargement n'est opérationnel.
- Aucun paiement PayPal automatisé ni webhook de confirmation n'est configuré.
- Cash Plus et Damane Cash ne sont pas reliés en mode marchand.
- Les produits restent préparés sur commande ; les fichiers finaux doivent être produits et contrôlés avant vente.

L'intégration GitHub CONNECTED dans Supabase signifie que l'accès GitHub est autorisé. Cela ne prouve pas à lui seul qu'un dépôt précis est synchronisé à ce projet, ni que l'authentification et les paiements sont déjà actifs.
