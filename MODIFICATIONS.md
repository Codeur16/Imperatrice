# 📝 Guide de Modification - L'Impératrice

## 🎨 Modifications Courantes

### 1. Changer les Couleurs du Thème

**Fichier** : `/src/index.css`

Cherchez les couleurs et remplacez-les :
```css
/* Actuel */
@apply bg-[#0a0a0a] text-[#F5F5DC];  /* Fond noir, texte crème */
```

Exemple : Changer l'or (#d4af37) en bleu (#3b82f6)
```bash
# Terminal: Remplacer dans tous les fichiers
find src -type f -name "*.jsx" -o -name "*.css" | xargs sed -i 's/#d4af37/#3b82f6/g'
```

Ou manuellement dans :
- `index.css`
- Chaque composant .jsx

---

### 2. Ajouter un Nouveau Plat au Menu

**Fichier** : `/src/components/MenuSection.jsx`

Cherchez `menuCategories` et ajoutez dans la catégorie appropriée :

```javascript
{
  name: "Filet Mignon",
  description: "Filet de boeuf de qualité, sauce Madère, légumes de saison",
  price: "45€",
  image: "https://link-to-image.jpg"
}
```

**Images recommandées** :
- Format : JPG ou PNG
- Taille : 400x300px
- Poids : < 100KB

---

### 3. Ajouter une Nouvelle Section

**Exemple** : Ajouter une section "Cocktails"

**Étape 1** : Créer le composant
```jsx
// /src/components/CocktailSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

const CocktailSection = () => {
  return (
    <section id="cocktails" className="py-20 lg:py-32 bg-[#0a0a0a]">
      {/* Contenu ici */}
    </section>
  );
};

export default CocktailSection;
```

**Étape 2** : Importer dans App.jsx
```jsx
import CocktailSection from '@/components/CocktailSection';

// Dans le JSX
<CocktailSection />
```

**Étape 3** : Ajouter au menu du Header
```jsx
const navItems = [
  // ... autres items
  { label: 'Cocktails', id: 'cocktails' }
];
```

---

### 4. Modifier le Numéro WhatsApp

**Fichier** : `/src/components/ReservationSection.jsx`

Ligne ~54 :
```javascript
// Cherchez :
const whatsappUrl = `https://wa.me/32491251453?text=${whatsappMessage}`;

// Remplacez le numéro :
const whatsappUrl = `https://wa.me/VOTRENUMERO?text=${whatsappMessage}`;
```

**Format** : Numéro international sans + ni espaces
- ✅ `32491251453` (correct)
- ❌ `+32 49 125 14 53` (incorrect)

---

### 5. Changer les Horaires de Réservation

**Fichier** : `/src/components/ReservationSection.jsx`

Ligne ~125 : Modifiez la liste des heures
```jsx
<option value="12:00">12:00</option>
<option value="12:30">12:30</option>
// Ajoutez ou supprimez selon vos horaires
<option value="22:00">22:00</option>
```

---

### 6. Modifier les Informations de Contact

**Fichier** : `/src/components/Footer.jsx`

Cherchez et remplacez :
```jsx
// Adresse
<span>121 b rue des maux, 7500 Tournai</span>

// Téléphone
<a href="tel:+237698780137">069 21 55 67</a>

// Lien WhatsApp (social media)
<a href="https://wa.me/32491251453">Message WhatsApp</a>
```

---

### 7. Ajouter des Liens Réseaux Sociaux

**Fichier** : `/src/components/Footer.jsx`

Remplacez les `href="#"` par vos URLs réelles :
```jsx
<a href="https://facebook.com/limperatrice" target="_blank">
  <Facebook size={20} />
</a>
<a href="https://instagram.com/limperatrice" target="_blank">
  <Instagram size={20} />
</a>
```

---

### 8. Changer le Logo

**Fichier** : `/src/components/Header.jsx`

Ligne ~25 :
```jsx
<img src="URL_DE_VOTRE_LOGO" alt="L'Impératrice Logo" />
```

**Recommandations** :
- Format : PNG avec transparence
- Taille : 200x200px max
- Ratio : Carré ou landscape

---

### 9. Modifier les Polices

**Fichier** : `/index.html`

Cherchez les imports Google Fonts :
```html
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;600&display=swap" rel="stylesheet">
```

**Alternatives populaires** :
- Playfair Display (élégant)
- Raleway (moderne)
- Lora (classique)

---

### 10. Ajouter un Footer Band (Promo)

**Fichier** : `/src/components/Footer.jsx`

Avant la section contact, ajoutez :
```jsx
<div className="bg-[#d4af37] text-[#0a0a0a] py-4 text-center mb-8">
  <p className="font-cinzel text-lg font-semibold">
    🎉 Profitez de 10% de réduction pour les premiers clients !
  </p>
</div>
```

---

## 🔒 Bonnes Pratiques

### Performance
- ✅ Optimisez les images avant upload
- ✅ Utilisez un CDN pour les médias lourds
- ✅ Comprimez les images avec TinyPNG

### Sécurité
- ✅ Ne commencez jamais de clés API
- ✅ Utilisez .env pour les données sensibles
- ✅ Validez toujours les formulaires côté serveur

### SEO
- ✅ Mettez à jour les méta tags
- ✅ Ajoutez des descriptions aux images
- ✅ Utilisez des URL propres

---

## 🧪 Tester Vos Modifications

```bash
# Serveur développement
npm run dev

# Ouvrir http://localhost:3000
# Tester toutes les modifications

# Build production
npm run build

# Prévisualisation
npm run preview
```

---

## 📱 Responsive Testing

**Utiliser DevTools (F12)**
1. Appuyez sur `F12`
2. Cliquez l'icône "Responsive"
3. Testez les breakpoints :
   - Mobile: 375px
   - Tablette: 768px
   - Desktop: 1024px

---

## 🔄 Workflow de Modification

1. **Modifiez** le code
2. **Sauvegardez** le fichier
3. **Vérifiez** dans le navigateur (HMR)
4. **Testez** sur mobile
5. **Committez** sur Git (optionnel)
6. **Déployez** si prêt

---

## ⚠️ Pièges à Éviter

| ❌ À Éviter | ✅ Faire Plutôt |
|-------------|-----------------|
| Modifier directement en production | Tester localement d'abord |
| Oublier les imports | Toujours importer les composants |
| Couleurs en dur dans le code | Utiliser des variables CSS |
| Images grandes en HTTP | Optimiser et utiliser HTTPS |
| Pas de backup | Utiliser Git pour versionner |

---

## 📞 Support Technique

**Si vous avez un problème** :
1. Vérifiez la console (F12)
2. Relancez `npm run dev`
3. Videz le cache (Ctrl+Shift+R)
4. Réinstallez `node_modules` si besoin

---

*Document de modification - Décembre 2025*
