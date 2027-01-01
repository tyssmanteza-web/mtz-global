# MTZ GLOBAL CROWN — feuille de route de mise en ligne
Dernière mise à jour : 1 janvier 2027

## Liens
- Site principal / boutique : https://tyssmanteza-web.github.io/mtz-global/
- Crown Dating : https://tyssmanteza-web.github.io/mtz-global/dating/
- Dépôt : https://github.com/tyssmanteza-web/mtz-global

## Ce qui est déjà enregistré
- Deux espaces séparés par navigation : boutique principale et Crown Dating.
- Bouton « Retour à la boutique » dans l'en-tête de Crown Dating.
- Bouton d'entrée vers Crown Dating depuis la boutique.
- Boutique responsive, fiches d'offres, filtres, formulaire de demande par WhatsApp/e-mail et lien PayPal.
- Page Dating avec présentation, tarifs indicatifs, formulaire d'intérêt, PWA installable et choix de langue FR/EN/AR.
- Fichiers de sauvegarde de la navigation dans sauvegardes/navigation-boutique-dating/.

## État réel : pas encore prêt pour un lancement commercial complet
La navigation et les pages vitrines sont publiées dans le dépôt. En revanche, les comptes, la découverte de profils, les likes/matchs, la messagerie, les paiements récurrents, les commandes enregistrées et la livraison automatique ne sont pas encore validés en production. Ne pas annoncer ces fonctions comme actives.

## À faire par le propriétaire — boutique
1. Vérifier que l'adresse de contact tyssmanteza@gmail.com reçoit bien les messages.
2. Vérifier le numéro WhatsApp affiché dans script.js et confirmer qu'il appartient bien au service client avant toute publicité.
3. Préparer réellement chaque fichier numérique affiché, contrôler son contenu, son format, son prix et son délai. Tant qu'un produit n'est pas prêt, ne pas demander de paiement pour celui-ci.
4. Confirmer le compte PayPal, le nom du bénéficiaire, les devises acceptées, les frais et les règles de remboursement. Tester un petit paiement réel et un remboursement si possible.
5. Pour Cash Plus et Damane Cash, obtenir un moyen de réception autorisé pour l'activité et les conditions écrites du prestataire. Les comptes personnels actuels ne sont pas une solution marchande garantie ; ne pas afficher les RIB ni données sensibles publiquement.
6. Choisir une structure/statut professionnel au Maroc et vérifier les obligations fiscales, facturation, protection des consommateurs et autorisation de recevoir les paiements avec un comptable ou les organismes compétents.
7. Ajouter une solution de commande sécurisée : identifiant de commande, stockage privé, notification vendeur, état de paiement vérifié et livraison contrôlée. Le formulaire actuel ouvre WhatsApp/e-mail ; il ne crée pas de commande dans une base.
8. Rédiger et publier les mentions légales, CGV, politique de confidentialité, politique de remboursement/rétractation et informations de contact exactes. Faire vérifier leur conformité pour les pays ciblés.

## À faire par le propriétaire — Supabase / comptes
1. Ouvrir le projet Supabase déjà associé au dépôt : https://supabase.com/dashboard/project/drhainfzqolokaphbpkf
2. Dans Project Settings > API, copier uniquement la clé publique « anon » ou « publishable ».
3. Remplacer la valeur COLLER_ICI_LA_CLE_PUBLISHABLE_OU_ANON dans le fichier racine supabase-config.js. Ne jamais mettre service_role, secret key, mot de passe, code SMS ou clé privée dans GitHub.
4. Dans SQL Editor, exécuter dating/schema.sql, puis dating/SECURITY-SETUP.sql. Tester d'abord dans un environnement de test et vérifier les politiques RLS.
5. Dans Authentication > URL Configuration, ajouter les URL autorisées du site et de Dating : https://tyssmanteza-web.github.io/mtz-global/ et https://tyssmanteza-web.github.io/mtz-global/dating/.
6. Configurer la confirmation e-mail, le modèle d'e-mail et les limites anti-abus.
7. Tester création de compte, confirmation, connexion, déconnexion, réinitialisation et suppression de compte.
8. Avant d'ouvrir les inscriptions, développer et tester l'interface de découverte, likes, matchs réciproques, conversations, blocage et signalement. Le SQL de sécurité préparé ne crée pas à lui seul ces écrans.

## À faire par le propriétaire — Dating, sécurité et droit
1. Définir les règles d'âge et une vraie procédure de vérification adaptée. La case « j'ai 18 ans » seule n'est pas une vérification d'âge robuste.
2. Prévoir une modération humaine, un canal de signalement, un traitement des urgences, une procédure de suspension et une réponse aux abus.
3. Publier les conditions d'utilisation, la politique de confidentialité, la durée de conservation et la procédure de suppression/export des données.
4. Faire auditer la sécurité, les accès administrateurs, les règles RLS, les sauvegardes et la protection des données avant de stocker des profils/messages réels.
5. Vérifier les obligations légales dans chaque pays ciblé. Ne pas ouvrir mondialement avant cette vérification.

## Paiements Dating
- Les montants Gratuit / Premium £4.99 / VIP £9.99 affichés sont indicatifs seulement.
- Aucun abonnement récurrent n'est activé. Il faut choisir un prestataire qui accepte légalement le vendeur et le pays, créer le compte marchand, mettre en place les paiements serveur et les webhooks, gérer annulation/remboursement et tester les événements avant activation.
- Ne jamais activer un abonnement en se basant uniquement sur une page de retour du navigateur ou une capture d'écran.

## Application mobile
- Le site Dating est une PWA installable depuis Safari (« Partager » > « Sur l'écran d'accueil »). Ce n'est pas encore une application publiée sur App Store ou Google Play.
- Pour publier des applications natives, il faut développer les versions iOS/Android, ouvrir les comptes développeur, préparer les captures, les règles de confidentialité et passer les examens des stores.

## Test final avant lancement
- Tester les liens boutique ↔ Dating sur iPhone et ordinateur.
- Tester tous les formulaires, e-mails, WhatsApp, liens et pages légales.
- Tester vitesse, accessibilité, affichage mobile, sauvegardes et restauration.
- Vérifier qu'aucun secret, RIB, numéro de carte, CVV, mot de passe ou code OTP n'est exposé.
- Effectuer des commandes et paiements de test, vérifier les remboursements et les confirmations.
- Lancer d'abord en bêta privée avec un petit groupe ; ouvrir au public seulement après validation.

## Règle de lancement
Ne pas accepter de paiements pour un service non prêt, ne pas annoncer une fonction inactive et ne pas collecter de profils/messages réels avant validation de la sécurité, de la modération et des documents légaux.
