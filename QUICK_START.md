# Guide Rapide - L'Impératrice Restaurant

## 🎯 Démarrage Immédiat

### 1. Vérifier que le serveur tourne
```bash
npm run dev
```
Le serveur sera disponible à : **http://localhost:3000**

### 2. Accéder au site
Ouvrez votre navigateur et allez à : **http://localhost:3000**

## 📝 Sections du Site

### Header
- Menu de navigation fixe
- Logo cliquable (retour vers accueil)
- Menu responsive pour mobile

### Héro (Accueil)
- Image de fond impactante
- Titre et description
- Bouton "Réserver une table"
- Chevron animé vers le menu

### Menu
- 4 catégories : Entrées, Assiettes, Plats, Desserts
- Images, descriptions et prix
- Effet hover sur les cartes

### Équipe
- 3 valeurs du restaurant
- Icônes significatives

### Réservation
- Formulaire complet
- Envoie automatiquement via WhatsApp
- Stockage local des données
- Notifications de confirmation

### Contact (Footer)
- Adresse et téléphone
- QR Code Facebook
- Liens réseaux sociaux

## 🔧 Modifications Courantes

### Changer le numéro WhatsApp
**Fichier** : `/src/components/ReservationSection.jsx`
```javascript
// Ligne ~54
const whatsappUrl = `https://wa.me/32491251453?text=${whatsappMessage}`;
// Remplacez 32491251453 par votre numéro
```

### Ajouter un plat au menu
**Fichier** : `/src/components/MenuSection.jsx`

Dans l'objet `menuCategories`, trouvez la catégorie et ajoutez :
```javascript
{
  name: "Nom du plat",
  description: "Description courte",
  price: "XX€",
  image: "URL_image"
}
```

### Changer les couleurs
**Fichier** : `/src/index.css`
Cherchez `#d4af37` (or) et `#0a0a0a` (noir) pour les remplacer

## 📱 Tester sur Mobile

1. Ouvrir DevTools (F12)
2. Cliquer sur l'icône responsive
3. Tester différentes tailles

## 🚀 Déployer en Production

```bash
npm run build
```

Cela crée un dossier `dist/` prêt à être uploadé.

## 📞 Informations Actuelles

- **Adresse** : 121 b rue des maux, 7500 Tournai
- **Téléphone** : 069 21 55 67
- **WhatsApp** : +32 491 25 14 53

## 🆘 Problèmes Courants

| Problème | Solution |
|----------|----------|
| Port 3000 utilisé | Changez le port dans `vite.config.js` |
| Images manquantes | Vérifiez les URLs dans les composants |
| Réservations perdues | Les données sont en localStorage, pas en base de données |
| Styles incorrect | Videz le cache (Ctrl+Shift+R) |

## 📚 Fichiers Importants

```
src/
├── App.jsx                 ← Composant racine
├── components/
│   ├── Header.jsx          ← Navigation
│   ├── HeroSection.jsx     ← Accueil
│   ├── MenuSection.jsx     ← Menu & plats
│   ├── ReservationSection.jsx ← Réservations ⚙️
│   ├── TeamSection.jsx     ← Équipe
│   └── Footer.jsx          ← Contact
└── index.css               ← Styles globaux
```

## 💡 Tips

- Tous les textes sont en français (facile à modifier)
- Design dark mode par défaut
- Animations fluides avec Framer Motion
- Responsive sur tous les écrans

## 🎓 En Cas de Doute

1. Vérifier le console (F12)
2. Relancer le serveur (`Ctrl+C` puis `npm run dev`)
3. Vider le cache (Ctrl+Shift+R)
4. Réinstaller les dépendances (`rm -rf node_modules && npm install`)
