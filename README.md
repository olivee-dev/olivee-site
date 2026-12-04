# Sito OLIVEE (olivee.dev)

Sito statico in tre lingue (italiano, inglese, spagnolo) fatto con Astro e Tailwind CSS.
Si pubblica gratis su Cloudflare Pages.

## Dove si cambiano i testi

Tutti i testi sono in un solo file: `src/i18n/ui.ts`.
Ogni lingua ha la sua sezione (`it`, `en`, `es`). Cambi una frase lì e la pagina si aggiorna.
Anche i dati della società (indirizzo, P.IVA, email) sono in fondo allo stesso file, nell'oggetto `company`.

## Pagine

| Indirizzo | Contenuto |
|---|---|
| `/` | Manda il visitatore alla sua lingua (italiano, spagnolo, altrimenti inglese) |
| `/it/`, `/en/`, `/es/` | Home |
| `/{lingua}/services/` | Servizi |
| `/{lingua}/agencies/` | Manutenzione white label per web agency |
| `/{lingua}/projects/` | Progetti |
| `/{lingua}/about/` | Chi siamo |
| `/{lingua}/contact/` | Modulo contatti |
| `/{lingua}/privacy/` | Informativa privacy |

## Provarlo sul tuo computer

```bash
npm install
npm run dev      # apre http://localhost:4321
npm run build    # crea la cartella dist/ da pubblicare
```

## Pubblicazione su Cloudflare (già fatta)

Il sito è un progetto **Workers** di Cloudflare collegato a questo repository
(Cloudflare ha unito Pages dentro Workers). La configurazione è nel file `wrangler.jsonc`:
pubblica solo i file statici della cartella `dist/`, senza codice server.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Indirizzo provvisorio: https://olivee-site.amministrazione-olivee.workers.dev

Ogni modifica caricata su GitHub (branch `main`) viene pubblicata da sola.

### Collegare olivee.dev (una volta sola)

Cloudflare → Workers & Pages → `olivee-site` → **Settings** → **Domains & Routes** → **Add** →
**Custom domain** → `olivee.dev` → Add. Ripeti con `www.olivee.dev`.
Il certificato HTTPS arriva da solo in pochi minuti.

## Email info@olivee.dev (gratis)

Cloudflare → olivee.dev → **Email** → Email Routing → attiva →
crea l'indirizzo `info@olivee.dev` che inoltra alla tua Gmail.
Per rispondere da Gmail con quell'indirizzo: Gmail → Impostazioni → Account → "Invia messaggio come".

## Modulo contatti (gratis)

1. Vai su web3forms.com, inserisci `info@olivee.dev` e ricevi una "access key" via email.
2. Cloudflare → Workers & Pages → `olivee-site` → Settings → **Build** → **Variables and secrets** (sono le variabili
   usate durante la build) → aggiungi `PUBLIC_WEB3FORMS_KEY` con quella chiave.
3. Rifai il deploy (Deployments → riesegui l'ultima build), oppure carica una modifica qualsiasi su GitHub.

Finché la chiave non c'è, il pulsante "Invia" apre il programma di posta del visitatore con il messaggio già scritto.

## Statistiche senza cookie (facoltativo)

Cloudflare → Web Analytics → aggiungi `olivee.dev`. Non usa cookie, quindi non serve il banner.

## Da controllare prima di pubblicare

- I nomi dei clienti nella pagina Progetti e nella home (Enel X, Mooney, Vodafone, Fastweb, Campari / Aperol, Snaitech):
  se un contratto vieta di citarli, toglili da `src/i18n/ui.ts`.
- I pacchetti di manutenzione non hanno prezzi pubblici: si chiede il listino.
