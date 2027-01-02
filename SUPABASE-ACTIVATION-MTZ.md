# MTZ GLOBAL CROWN / ChatDating — activation Supabase

## Projet
- URL Supabase : https://drhainfzqolokaphbpkf.supabase.co
- Tableau de bord : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf
- Site : https://tyssmanteza-web.github.io/mtz-global/
- ChatDating : https://tyssmanteza-web.github.io/mtz-global/dating/

## Configuration constatée dans GitHub
- Le fichier racine `supabase-config.js` contient déjà une URL de projet et une clé publique publishable.
- Cette clé publique peut être utilisée dans le navigateur, mais elle ne suffit pas à sécuriser les tables : les politiques RLS sont obligatoires.
- Une clé secrète Supabase a été partagée dans une conversation. Révoquez-la immédiatement dans Supabase et créez-en une nouvelle. Ne l'insérez jamais dans GitHub, JavaScript navigateur ou un formulaire.

## Étapes à faire dans Supabase
1. Ouvrir Authentication > URL Configuration.
2. Définir Site URL : `https://tyssmanteza-web.github.io/mtz-global/`.
3. Ajouter comme Redirect URLs :
   - `https://tyssmanteza-web.github.io/mtz-global/**`
   - `https://tyssmanteza-web.github.io/mtz-global/dating/**`
4. Dans SQL Editor, exécuter une seule fois `dating/schema.sql`.
5. Exécuter ensuite `dating/SECURITY-SETUP.sql`.
6. Vérifier que RLS est activé sur toutes les tables et que les politiques empêchent un utilisateur de lire ou modifier les profils privés d'autres utilisateurs.
7. Tester inscription, confirmation e-mail, connexion, déconnexion et sauvegarde de profil avec des comptes de test.

## État fonctionnel constaté dans le dépôt
- Page vitrine et navigation multilingue.
- Lien ChatDating présent dans les menus français, anglais et arabe.
- Page Dating et interface de compte préparées.
- Le client Supabase est référencé dans `supabase-config.js` et les scripts d'authentification.
- La page Marrakech reçoit des demandes par WhatsApp, sans réservation ou paiement automatique.

## Ce qui reste à développer / valider avant ouverture publique
- Exécuter les deux scripts SQL et tester réellement Supabase.
- Vérifier la récupération de compte et les URL de confirmation.
- Développer et tester découverte de profils, likes, matchs et messagerie.
- Mettre en place modération, blocage, signalement, procédure de suppression des données et vérification d'âge adaptée.
- Publier les mentions légales, politique de confidentialité et conditions d'utilisation.
- Configurer un système de paiement fiable avant de vendre Premium/VIP. Les tarifs visibles sont indicatifs et aucun abonnement n'est actif.

Ne pas annoncer ChatDating comme une application de rencontre entièrement opérationnelle tant que ces contrôles et fonctions ne sont pas terminés.
