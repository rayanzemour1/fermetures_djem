# Fermetures Djem – site web

Site vitrine : volets roulants, rideaux métalliques, fenêtres, portails, garde-corps, fermetures industrielles, motorisation et dépannage.

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans dist/
```

## Formulaire de devis

Envoi par [EmailJS](https://www.emailjs.com). Variables à définir (fichier `.env` en local, réglages de build Cloudflare en ligne) :

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Champs transmis au modèle : `from_name`, `phone`, `from_email`, `service_type`, `message`.

## Mise en ligne

Cloudflare Workers Builds publie automatiquement chaque envoi sur la branche de production (`wrangler.jsonc`).

- En-têtes de sécurité : `public/_headers`. Tout nouveau service externe (script, image, API) doit y être autorisé.
- Si un nom de domaine est ajouté, remplacer l'adresse `workers.dev` dans `index.html`, `public/robots.txt` et `public/sitemap.xml`.

## Contenu

- Logos des marques : `src/assets/marques/<clé>.svg|png|webp` (liste dans `src/components/Marques.jsx`).
- Logo d'origine : `design/logo-original.png`.
