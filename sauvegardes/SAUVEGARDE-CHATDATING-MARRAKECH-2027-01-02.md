# Sauvegarde — MTZ GLOBAL CROWN / ChatDating — 2027-01-02

## Modifications
- ChatDating ajouté à la navigation française, anglaise et arabe pour qu'il reste accessible après changement de langue.
- Nouvelle page `marrakech.html` avec demandes de location de voiture (sur devis) et visite guidée (13 GBP/jour).
- Formulaire de demande préparant une prise de contact WhatsApp ; aucune disponibilité, réservation ou transaction n'est confirmée automatiquement.

## Liens
- Site : https://tyssmanteza-web.github.io/mtz-global/
- ChatDating : https://tyssmanteza-web.github.io/mtz-global/dating/
- Services Marrakech : https://tyssmanteza-web.github.io/mtz-global/marrakech.html

## Activation encore nécessaire
- Vérifier les conditions d'exploitation et travailler avec un loueur autorisé pour les véhicules.
- Le guidage touristique doit être assuré par un guide accrédité ; vérifier les autorisations applicables avant de vendre la prestation.
- Tester les formulaires WhatsApp sur iPhone et Android.
- Supabase Auth et la base de données ChatDating nécessitent encore la configuration/validation du projet, les tables et politiques RLS, et des tests réels.
- Les abonnements et paiements ne sont pas activés. Ne pas annoncer de réservation ni paiement automatique.

## Sécurité
Une clé secrète Supabase a été partagée dans une conversation précédente. La révoquer/faire tourner immédiatement dans le tableau de bord Supabase. Ne jamais la mettre dans GitHub ou dans du JavaScript côté navigateur. Seule une clé publishable/anon peut être publique, avec des politiques RLS correctes.
