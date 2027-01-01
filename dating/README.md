# MTZ GLOBAL CROWN DATING — dossier de lancement
Site : https://tyssmanteza-web.github.io/mtz-global/dating/
Application installable : ouvrir ce lien dans Safari/Chrome puis choisir « Ajouter à l’écran d’accueil ».
## Modèle économique
- Gratuit : profil, découverte limitée, likes limités.
- Premium : £4.99/mois, likes étendus et messagerie après match.
- VIP : £9.99/mois, avantages Premium, visibilité boostée et mode discret.
- Boost ponctuel : £1.49 (à intégrer après le paiement récurrent).
## Activation technique obligatoire
1. Dans Supabase, ouvrir Project Settings > API.
2. Copier uniquement la clé publique anon/publishable.
3. Remplacer COLLER_ICI_LA_CLE_PUBLISHABLE_OU_ANON dans le fichier racine supabase-config.js. Ne jamais utiliser service_role.
4. Dans Supabase SQL Editor, exécuter le fichier schema.sql de ce dossier.
5. Avant ouverture publique, compléter les règles de match, messages, signalements, blocage, modération, âge, suppression de compte et paiement serveur. Les messages ne sont volontairement pas ouverts par les règles SQL initiales.
6. Brancher un prestataire de paiement autorisé et des fonctions serveur/webhooks pour confirmer les abonnements. Ne jamais faire confiance au prix ou au statut envoyé par le navigateur.
## Important
La vitrine, l'espace de compte et l'installation PWA sont préparés. Le service de comptes nécessite la clé publique. La messagerie, les matchs et les paiements ne sont pas encore prêts pour la production. Ne pas annoncer le service comme ouvert avant tests de sécurité, conformité, conditions générales et politique de confidentialité.
