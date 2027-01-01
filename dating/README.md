# MTZ GLOBAL CROWN DATING — guide rapide

## Ouvrir le site sur iPhone
1. Ouvrir https://tyssmanteza-web.github.io/mtz-global/dating/ dans Safari.
2. Toucher le bouton Partager.
3. Choisir « Sur l'écran d'accueil » puis « Ajouter ».
4. L'icône Crown Dating apparaît sur l'écran d'accueil. C'est une application web installable (PWA), pas encore une application publiée sur App Store ou Google Play.

## Prix indicatifs
- Gratuit : profil et découverte limitée.
- Premium : £4.99/mois.
- VIP : £9.99/mois.
Ces tarifs sont proposés à titre indicatif. Aucun paiement n'est actif.

## Configuration technique restante
1. Dans Supabase, ouvrir Project Settings > API.
2. Copier uniquement la clé publique anon/publishable.
3. Remplacer COLLER_ICI_LA_CLE_PUBLISHABLE_OU_ANON dans le fichier racine supabase-config.js. Ne jamais utiliser service_role.
4. Exécuter dating/schema.sql dans Supabase SQL Editor.
5. Exécuter `dating/SECURITY-SETUP.sql` après le schéma initial. Tester les règles de match réciproque, messages, signalements et blocage dans un projet de test.
6. Compléter l'interface de découverte, likes, matchs, messagerie, modération, âge et suppression de compte avant ouverture.
7. Brancher un prestataire de paiement autorisé avec validation côté serveur et webhooks.
8. Publier les mentions légales, conditions et politique de confidentialité adaptées aux pays desservis.

Voir aussi `LANCEMENT-CHECKLIST.md` à la racine du dépôt pour la liste complète des actions à faire par le propriétaire.

## État réel
La vitrine légère, le design mobile, la base PWA et l'interface de compte sont préparés. L'authentification attend la clé publique Supabase. Les matchs, la messagerie et les paiements ne sont pas encore prêts pour la production.
