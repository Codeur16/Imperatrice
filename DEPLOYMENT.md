# 🚀 Guide de Déploiement - L'Impératrice

## Option 1 : Vercel (Recommandé - Gratuit & Facile)

### Prérequis
- Compte GitHub, GitLab ou Bitbucket
- Code poussé sur un repository

### Étapes
1. **Pousser le code sur GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/imperatrice.git
git push -u origin main
```

2. **Aller sur Vercel.com**
   - Cliquer sur "New Project"
   - Connecter votre repo GitHub
   - Sélectionner le repo "imperatrice"

3. **Configuration Vercel**
   - Framework: Vite
   - Root Directory: ./
   - Build Command: npm run build
   - Output Directory: dist

4. **Déployer**
   - Cliquer "Deploy"
   - Vercel déploiera automatiquement à chaque push sur main

### URL Finale
Vercel fournira une URL du type : `https://imperatrice.vercel.app`

---

## Option 2 : Netlify (Gratuit & Facile)

### Étapes
1. **Préparer le code**
```bash
npm run build
```

2. **Aller sur Netlify.com**
   - Cliquer "Add new site" > "Deploy manually"
   - Glisser-déposer le dossier `dist/`

OU

   - Connecter votre repo Git
   - Netlify construira automatiquement à chaque push

### Configuration
- Build command: `npm run build`
- Publish directory: `dist`

### URL Finale
Netlify fournira une URL automatique ou utilisez un domaine custom

---

## Option 3 : Heroku (Gratuit avec limitations)

### Étapes
1. **Installer Heroku CLI**
2. **Créer un serveur express simple** (optionnel pour servir les fichiers)
3. **Deployer**

*(Plus complexe, non recommandé pour un site static)*

---

## Option 4 : Hébergement Traditionnel (cPanel, FTP)

### Prérequis
- Accès cPanel ou FTP
- Domaine configuré

### Étapes
1. **Construire le projet**
```bash
npm run build
```

2. **Transférer les fichiers**
   - Depuis votre ordinateur
   - Dossier `dist/` → racine publique du serveur (public_html)
   - Via FTP ou cPanel File Manager

3. **Tester**
   - Accéder à votre domaine
   - Vérifier que tout fonctionne

---

## Option 5 : Docker (Pour Serveurs Avancés)

### Créer `Dockerfile`
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=0 /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Construire et lancer
```bash
docker build -t imperatrice .
docker run -p 3000:3000 imperatrice
```

---

## Recommandation Finale : **VERCEL**

**Pourquoi Vercel ?**
- ✅ Gratuit pour projets statiques
- ✅ Déploiement instantané
- ✅ Domaine custom facile
- ✅ SSL/HTTPS automatique
- ✅ Builds automatiques
- ✅ Support React/Vite natif

---

## Configurer un Domaine Custom

### Avec Vercel
1. Aller dans Project Settings
2. Cliquer "Domains"
3. Ajouter votre domaine
4. Modifier les DNS chez votre registrar

### Avec Netlify
1. Aller dans Site settings
2. Cliquer "Domain management"
3. Ajouter votre domaine
4. Modifier les DNS

---

## Checklist Pré-Déploiement

- [ ] Code testé localement
- [ ] Images optimisées
- [ ] Lien WhatsApp correct
- [ ] Adresse et téléphone à jour
- [ ] Réseaux sociaux configurés
- [ ] Métadonnées SEO complètes
- [ ] Pas d'erreurs console (F12)
- [ ] Responsive testé sur mobile

---

## Après le Déploiement

### Monitoring
- Vérifier les logs
- Tester toutes les pages
- Tester le formulaire de réservation
- Vérifier WhatsApp

### Optimisations
- Ajouter Google Analytics
- Configurer Sitemap
- Ajouter robots.txt
- Optimiser les images avec un service CDN

---

## Problèmes Courants

| Problème | Solution |
|----------|----------|
| Page blanche | Vérifier les logs de build |
| Routes ne marchent pas | Configurer rewrites (Vercel) |
| Images manquantes | Vérifier les URLs relatives |
| Formulaire ne marche pas | Vérifier WhatsApp URL |

---

## Support & Aide

- **Vercel** : https://vercel.com/docs
- **Netlify** : https://docs.netlify.com
- **Vite** : https://vitejs.dev/guide/static-deploy.html

---

*Document généré - 29 décembre 2025*
