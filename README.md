🚀 Ayimolou Backend - Orax Startup
Bienvenue sur le serveur de l'application Aimolou. Ce projet utilise Node.js, Express, TypeScript et Firebase.

🏗️ Architecture et Couches de Transmission
Pour comprendre comment fonctionne le serveur, imaginez une commande au restaurant. Voici le rôle de chaque dossier :

1. 🛡️ middleware/ (Le Portier)
C'est la première sécurité. Avant même d'écouter la demande, le middleware vérifie si l'utilisateur est bien "invité" (authentifié via Clerk). Si le badge n'est pas bon, il bloque l'accès.

2. 📍 routes/ (Le Menu des adresses)
C'est ici que sont définies les URLs (ex: /api/orders). Le dossier routes dit au serveur : "Si quelqu'un appelle cette adresse avec la méthode POST, envoie-le vers tel contrôleur".

3. 🎮 controllers/ (Le Maître d'Hôtel)
Il reçoit la demande des routes. Son rôle est de :

Lire ce que l'utilisateur a envoyé.

Appeler les bons Services.

Répondre à l'utilisateur (Succès ou Erreur).

4. ⚙️ services/ (La Cuisine / Logique Métier)
C'est le cœur de l'ingénierie. Les services ne s'occupent pas d'Internet, ils s'occupent uniquement des données. C'est ici qu'on calcule les prix, qu'on vérifie les stocks et qu'on communique avec Firebase.

5. 🗄️ models/
Ici, on définit la forme des données. Par exemple : "Une Commande doit obligatoirement avoir un prix, une liste de plats et une adresse". Cela évite les erreurs de saisie.

6. 🔌 config/ (Les Prises Électriques)
Ce dossier contient les connexions aux outils externes comme la base de données Firebase. C'est le "tableau électrique" du projet.

🔄 Flux d'une donnée
Requête Client ➡️ Middleware ➡️ Route ➡️ Controller ➡️ Service ➡️ Firebase