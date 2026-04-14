# LinkedAuto 🚀

Générateur automatique de posts LinkedIn alimenté par l'IA.

---

## Structure du projet

```
linkedauto/
├── app/
│   ├── layout.js          → Layout racine Next.js
│   ├── page.jsx           → Landing page (route /)
│   └── dashboard/
│       └── page.jsx       → Dashboard outil (route /dashboard)
├── .env.local.example     → Variables d'environnement à configurer
├── next.config.js
└── package.json
```

---

## Installation & lancement local

```bash
# 1. Installe les dépendances
npm install

# 2. Copie le fichier d'environnement
cp .env.local.example .env.local

# 3. Ouvre .env.local et remplace les valeurs :
#    - NEXT_PUBLIC_ANTHROPIC_API_KEY  → ta clé sur console.anthropic.com
#    - NEXT_PUBLIC_STRIPE_PRO_URL     → ton lien Stripe Pro
#    - NEXT_PUBLIC_STRIPE_AGENCE_URL  → ton lien Stripe Agence

# 4. Lance en local
npm run dev
# → Ouvre http://localhost:3000
```

---

## Déploiement sur Vercel

```bash
# 1. Initialise git
git init
git add .
git commit -m "first commit"

# 2. Crée un repo sur github.com puis :
git remote add origin https://github.com/TON_PSEUDO/linkedauto.git
git push -u origin main

# 3. Sur vercel.com :
#    → New Project → Importe ton repo GitHub → Deploy
#
# 4. Ajoute tes variables d'environnement dans :
#    Vercel → Projet → Settings → Environment Variables
#    (les mêmes que dans .env.local)
```

---

## Configuration Stripe

1. Crée un compte sur stripe.com
2. Va dans **Catalogue de produits** → **Ajouter un produit**
3. Crée :
   - `LinkedAuto Pro` → 29€/mois → récurrent
   - `LinkedAuto Agence` → 99€/mois → récurrent
4. Pour chaque produit → **Créer un lien de paiement**
5. Copie ces liens dans ton `.env.local`

---

## Routes

| Route | Description |
|---|---|
| `/` | Landing page de vente |
| `/dashboard` | L'outil de génération |
