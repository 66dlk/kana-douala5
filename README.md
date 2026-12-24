# Dr Abel Kana · Douala Vᵉ — site-affiche et démo guidée

Site statique, sans serveur ni base de données. Les pages sont générées par `build.mjs` à partir du dossier `content/`.

## Démarrer

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:4321 (démo : `/demo/`, anglais : `/en/`).

## Modifier les textes, sans toucher au code

Tout est dans `content/`. Chaque texte existe en français (`fr`) et en anglais (`en`).

| Fichier | Contenu |
|---|---|
| `config.json` | mode de campagne, dates, numéros WhatsApp, adresse du site, couleurs |
| `site.json` | nom, slogan, accueil, pidgin, vie privée |
| `candidat.json`, `programme.json`, `plan.json`, `pourquoi.json`, `signale.json`, `rejoindre.json` | une page chacun |
| `demo/*.json` | les étapes de la démo : `tour`, `whatsapp`, `facebook`, `tiktok`, `coupure`, `pilotage`, `offre` |

**Compléter un champ :** remplacez `[[texte]]`, crochets compris, par la vraie information. Tant que les crochets sont là, le site affiche un champ jaune « à compléter ».

**Numéros WhatsApp :** format international, chiffres seuls (`2376XXXXXXXX`). `offerWhatsApp` est le vôtre (bouton « Discutons sur WhatsApp ») ; `campaignWhatsApp` est celui de la campagne. Tant qu'un numéro est vide, le bouton montre le message prévu au lieu d'écrire à un inconnu.

**SMS :** la construction échoue si le SMS dépasse 160 caractères ou contient une lettre hors alphabet SMS (ê, ç, ᵉ…), qui réduirait la limite à 70.

## `CAMPAIGN_MODE`

| Valeur | Période | Effet |
|---|---|---|
| `pre` (défaut) | avant le 23 janvier | aucun « VOTEZ » ni appel au vote, même dans le code des pages ; contenu civique et santé |
| `live` | 23 janvier au 6 février | campagne complète |
| `silence` | 7 février | message neutre sur toutes les pages, sans nom ni photo |

Le changement n'est **pas automatique** : modifiez `content/config.json`, ou la variable `CAMPAIGN_MODE` dans Cloudflare Pages (elle l'emporte), puis relancez un déploiement. Prévoyez ces relances le 23 janvier et le 6 février au soir. Un bloc peut être réservé à un mode avec `"modes": ["live"]` ; un texte peut varier avec `{"pre": …, "live": …}`.

## Maquette ou site public

`demoMode: true` affiche le badge « Maquette de démonstration », bloque l'indexation et inclut `/demo/`. Avec `false`, la démo et les PDF disparaissent, et la construction échoue s'il reste un champ à compléter.

## Mettre en ligne avec GitHub Pages

Dans le dépôt : Settings → Pages → Source : **GitHub Actions**. Chaque modification envoyée sur `main` republie le site en une à deux minutes (`.github/workflows/pages.yml`). Pour changer un texte depuis un téléphone : ouvrez le fichier dans `content/`, touchez le crayon, puis « Commit changes ». Pour changer de mode, modifiez `CAMPAIGN_MODE` dans `content/config.json`.

Avec un compte GitHub gratuit, le dépôt doit être public.

## Autre choix : Cloudflare Pages

**Avec Git :** Workers & Pages → Create → Pages → connecter le dépôt. Commande : `npm run build`. Dossier : `dist`.

**Sans Git :** Workers & Pages → Create → Pages → Upload assets, puis déposez le contenu de `dist`. Pour l'aperçu WhatsApp, construisez d'abord avec l'adresse finale :

```bash
SITE_URL=https://votre-projet.pages.dev npm run build
```

L'adresse est détectée seule avec la méthode Git, mais renseignez `siteUrl` dès que vous avez un domaine. Statistiques sans cookie : `cloudflareAnalyticsToken`.

## Images et PDF

- `assets/poster.png` et `poster-wide.png` : affiches extraites de captures WhatsApp (720 px). Dès que possible, remplacez-les par les originaux.
- `public/img/portrait.webp` : portrait détouré depuis l'affiche, visage non modifié. Gardez 640 × 776 px et moins de 80 Ko.
- PDF (offre, flyer A6, FAQ) et image d'aperçu : à refaire après chaque changement de texte, pour `pre` et pour `live`. Pour un vrai QR code sur le flyer, mettez `SITE_URL=https://66dlk.github.io/kana-douala5` devant la commande.

```bash
npm install --no-save playwright && npx playwright install chromium
```

```bash
npm run pdf
```

```bash
CAMPAIGN_MODE=live npm run pdf
```

## Vérifier

```bash
npm run check
```

Contrôle : poids et vitesse de l'accueil, les 7 étapes à 360 et 1280 px en français et en anglais, badge, noindex, absence d'appel au vote en `pre`, aucun tiers sauf OpenStreetMap, aucun cookie.

## À vérifier avant d'envoyer le lien

1. « Je reste votre médecin » (vidéo 4) suppose qu'il est médecin. À confirmer.
2. La phrase sur la plateforme WhatsApp fermée aux candidats : à relire dans la politique officielle, https://business.whatsapp.com/policy. Vérifiez aussi que l'application WhatsApp Business convient à une campagne.
3. Les noms des quartiers et le total de 31 : à valider avec la liste officielle.
4. Les positions des points sur la carte sont approximatives.
5. Le pidgin doit être relu par un locuteur natif.
6. Les informations ELECAM (adresses, horaires, pièces) sont à confirmer.
7. « Le choix de la liste » dans le jeu du budget est un exemple.

8. La vision « commune la plus dynamique du Cameroun » et « le Dubaï de notre cher pays » parle au nom du candidat : il doit l'approuver. Elle est dans `site.json` (`vision`), `programme.json`, `demo/tour.json` et `demo/facebook.json`. Une fois validée, supprimez les marques `[[!…]]`.

## Règles gardées par le site

Aucun compte réel connecté ; l'en-tête CSP interdit au navigateur tout appel à Meta, TikTok ou WhatsApp. Les personnages dessinés n'ont pas de visage. Tout chiffre de démonstration porte « exemple ». Pas de cookie ; formulaires sans envoi.

## Champs à compléter

Liste tenue à jour à chaque construction.

<!-- placeholders -->
| Où (dans `content/`) | À fournir |
|---|---|
| `config.siteUrl` | à remplir |
| `config.campaignWhatsApp` | à remplir |
| `config.offerWhatsApp` | à remplir |
| `site.vision.status` | à valider : vision proposée, au nom du candidat |
| `site.official` | numéro et liens officiels |
| `site.privacy.items[6]` | nom et contact du responsable |
| `candidat.story[1].text` | enfance, famille, études : deux ou trois phrases |
| `candidat.story[2].text` | profession, lieu d'exercice, ce qu'il y a appris |
| `candidat.story[3].text` | quartier, années de vie ou de travail dans la commune |
| `candidat.figures[1].value` | nombre |
| `candidat.figures[2].value` | nombre |
| `candidat.figures[3].value` | rang |
| `programme.pillars[1].quoi` | engagement santé |
| `programme.pillars[1].pourquoi` | constat |
| `programme.pillars[1].comment` | moyens |
| `programme.pillars[1].quand` | échéance |
| `programme.pillars[1].verifier` | preuve visible |
| `programme.pillars[2].quoi` | engagement cadre de vie |
| `programme.pillars[2].pourquoi` | constat |
| `programme.pillars[2].comment` | moyens |
| `programme.pillars[2].quand` | échéance |
| `programme.pillars[2].verifier` | preuve visible |
| `programme.pillars[3].quoi` | engagement économie |
| `programme.pillars[3].pourquoi` | constat |
| `programme.pillars[3].comment` | moyens |
| `programme.pillars[3].quand` | échéance |
| `programme.pillars[3].verifier` | preuve visible |
| `programme.pillars[4].quoi` | engagement transparence |
| `programme.pillars[4].pourquoi` | constat |
| `programme.pillars[4].comment` | moyens |
| `programme.pillars[4].quand` | échéance |
| `programme.pillars[4].verifier` | preuve visible |
| `plan.timeline[1].text` | première action |
| `plan.timeline[2].text` | deuxième action |
| `plan.timeline[3].text` | troisième action |
| `plan.timeline[4].text` | quatrième action |
| `plan.game.listWhy` | choix réel de la liste et sa raison, en deux phrases |
| `pourquoi.team[3].name` | nom |
| `pourquoi.team[3].role` | rôle, quartier |
| `pourquoi.team[4].name` | nom |
| `pourquoi.team[4].role` | rôle, quartier |
| `pourquoi.team[5].name` | nom |
| `pourquoi.team[5].role` | rôle, quartier |
| `pourquoi.team[6].name` | nom |
| `pourquoi.team[6].role` | rôle, quartier |
| `pourquoi.voteSteps[1]` | adresse et horaires officiels |
| `pourquoi.voteSteps[2]` | moyen officiel de vérification |
| `pourquoi.voteSteps[3]` | heures d'ouverture et pièces à présenter |
| `demo.whatsapp.flows.1[1]` | bio courte, trois phrases |
| `demo.whatsapp.flows.3[1]` | lien vers le plan détaillé |
| `demo.whatsapp.flows.4[1]` | adresse et horaires officiels |
| `demo.facebook.posts[1].text` | à valider : vision proposée |
| `demo.facebook.posts[2].card` | engagement |
| `demo.facebook.posts[6].text` | adresse et horaires officiels |
| `demo.facebook.posts[7].text` | X |
| `demo.facebook.posts[7].text` | nom, métier, quartier |
| `demo.tiktok.clips[4].script` | profession à confirmer avant tournage |
| `demo.tiktok.clips[6].script` | mesure 1 |
| `demo.tiktok.clips[6].script` | mesure 2 |
| `demo.tiktok.clips[6].script` | mesure 3 |
| `demo.tiktok.clips[7].script` | horaires officiels |
| `demo.tiktok.clips[7].script` | autres pièces à confirmer |
| `demo.tiktok.clips[7].pidgin` | horaires officiels |
| `demo.tiktok.clips[7].pidgin` | autres pièces à confirmer |
| `demo.coupure.sms.text` | numéro |
| `demo.coupure.faq.items[1].a` | bio courte |
| `demo.coupure.faq.items[2].a` | un engagement par pilier |
| `demo.coupure.faq.items[3].a` | numéro |
| `demo.coupure.faq.items[4].a` | adresse et horaires officiels |
| `demo.coupure.faq.items[5].a` | numéro |
| `demo.coupure.faq.items[5].a` | adresse |
| `demo.offre.agency` | nom de votre équipe ou agence |
| `demo.offre.packages[1].name` | nom de la formule 1 |
| `demo.offre.packages[1].content[1]` | contenu 1 |
| `demo.offre.packages[1].content[2]` | contenu 2 |
| `demo.offre.packages[1].content[3]` | contenu 3 |
| `demo.offre.packages[1].price` | prix FCFA |
| `demo.offre.packages[2].name` | nom de la formule 2 |
| `demo.offre.packages[2].content[1]` | contenu 1 |
| `demo.offre.packages[2].content[2]` | contenu 2 |
| `demo.offre.packages[2].content[3]` | contenu 3 |
| `demo.offre.packages[2].price` | prix FCFA |
| `demo.offre.packages[3].name` | nom de la formule 3 |
| `demo.offre.packages[3].content[1]` | contenu 1 |
| `demo.offre.packages[3].content[2]` | contenu 2 |
| `demo.offre.packages[3].content[3]` | contenu 3 |
| `demo.offre.packages[3].price` | prix FCFA |
<!-- /placeholders -->
