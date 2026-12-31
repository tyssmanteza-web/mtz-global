# MTZ GLOBAL CROWN — espace client et paiements sécurisés

## État actuel
Le site est publié sur GitHub Pages. GitHub Pages sert les fichiers statiques : il ne gère pas à lui seul les comptes clients, les mots de passe, une base de données privée ou les notifications de paiement.

Aucun formulaire de connexion factice ne doit être présenté comme fonctionnel. Aucun mot de passe ne doit être stocké dans le dépôt GitHub, dans le navigateur ou dans un fichier public.

## Architecture proposée
- **Espace client : Supabase Auth** pour inscription par e-mail, connexion, vérification de l'adresse, réinitialisation du mot de passe et sessions.
- **Données clients et commandes : Supabase Database** avec Row Level Security (RLS), afin que chaque client ne voie que ses propres commandes et téléchargements.
- **Paiement international : PayPal Checkout** avec une intégration côté serveur / fonction sécurisée et vérification serveur des transactions avant de marquer une commande comme payée.
- **Paiement local :** à ajouter uniquement après ouverture d'un moyen marchand compatible et réception de sa documentation technique.
- **Livraison numérique :** fichiers privés, accessibles uniquement après confirmation serveur du paiement.

## Conditions indispensables avant activation
1. Le propriétaire crée un projet Supabase et configure l'URL du site autorisée ainsi que les redirections e-mail.
2. Le propriétaire confirme qu'il dispose d'un compte PayPal Business éligible au checkout. La documentation PayPal Maroc indique qu'un compte Business est requis pour l'intégration Standard Checkout et que la demande doit être approuvée.
3. Les identifiants secrets PayPal et les clés secrètes Supabase restent dans les secrets du backend, jamais dans les fichiers HTML/JavaScript publics ou dans GitHub.
4. Les conditions de vente, la politique de confidentialité, les remboursements, les coordonnées professionnelles et les règles de livraison doivent être finalisées avant l'ouverture des ventes automatisées.
5. Les moyens Cash Plus et Damane Cash personnels ne peuvent pas être considérés comme une confirmation de paiement automatique. Ne pas afficher de coordonnées personnelles publiquement.

## Flux de commande attendu
1. Le client crée un compte et vérifie son e-mail.
2. Il choisit un produit dont le fichier final est prêt.
3. Le serveur crée une commande en attente et initie le checkout chez le prestataire.
4. Le prestataire confirme le paiement au serveur par notification vérifiable.
5. Le serveur marque la commande comme payée et autorise l'accès au fichier privé.
6. Le client retrouve son historique et ses téléchargements dans son espace personnel.

## État de mise en service
**Préparation uniquement — non activé.** L'espace client et le paiement automatique ne doivent pas être annoncés comme disponibles avant la configuration des comptes, du backend, des clés, des règles RLS et des tests de paiement réels en environnement de test.
