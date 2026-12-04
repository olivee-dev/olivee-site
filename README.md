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

## Modulo contatti ed email di conferma

Il modulo invia i dati a una piccola funzione del sito (`worker/index.ts`) che manda due email tramite **Brevo**
(piano gratuito, 300 email al giorno):

1. una notifica a `info.olivee.dev@gmail.com` (rispondendo, scrivi direttamente a chi ha compilato il modulo);
2. una conferma a chi ha compilato il modulo, nella sua lingua, con logo e colori OLIVEE (`worker/emails.ts`).

Finché Brevo non è configurato, il modulo continua a usare Web3Forms (`PUBLIC_WEB3FORMS_KEY`), senza email di conferma.

### Configurare Brevo (una volta sola)

1. Crea un account gratuito su brevo.com.
2. **Senders, Domains & Dedicated IPs → Domains → Add a domain** → `olivee.dev`.
   Brevo mostra alcuni record DNS (codice Brevo, DKIM, DMARC): se offre il collegamento automatico con Cloudflare usalo,
   altrimenti copiali in Cloudflare → olivee.dev → **DNS → Records**.
   Attenzione: esiste già un record SPF (`v=spf1 include:_spf.mx.cloudflare.net ~all`) creato da Email Routing.
   Non crearne un secondo: se Brevo lo chiede, modifica quello esistente aggiungendo `include:spf.brevo.com`.
3. **Senders → Add a sender**: nome `OLIVEE`, email `info@olivee.dev`.
4. **SMTP & API → API keys → Generate a new API key**. Copiala.
5. Cloudflare → Workers & Pages → `olivee-site` → **Settings → Variables and Secrets** (quella in alto, NON quella della Build)
   → **Add** → tipo **Secret** → nome `BREVO_API_KEY` → incolla la chiave → Deploy.

### Anti-spam con Cloudflare Turnstile

Il widget è già collegato al modulo (sitekey `0x4AAAAAAGfrapsAhECTw4MC`, azione `contact`).
Il server controlla che il token sia valido, che l'azione sia `contact` e che il dominio sia tra quelli
in `TURNSTILE_HOSTNAMES` (in `wrangler.jsonc`). Ogni token vale una sola volta: dopo ogni invio il widget si rinnova.

Manca solo la chiave segreta, che non va mai scritta nel codice:
Cloudflare → Turnstile → il widget → copia la **Secret key** →
Workers & Pages → `olivee-site` → **Settings → Variables and Secrets** (runtime, non Build) →
**Add** → tipo **Secret** → nome `TURNSTILE_SECRET` → Deploy.

Finché la chiave segreta non c'è, il controllo viene saltato (il modulo funziona, ma senza protezione).
Nel widget Turnstile, alla voce Hostnames, devono esserci `olivee.dev` e `www.olivee.dev`.

### Cambiare i testi delle email

Tutti i testi sono in `worker/emails.ts`, nell'oggetto `T` (una sezione per lingua).

## Statistiche senza cookie (facoltativo)

Cloudflare → Web Analytics → aggiungi `olivee.dev`. Non usa cookie, quindi non serve il banner.

## Da controllare prima di pubblicare

- I nomi dei clienti nella pagina Progetti e nella home (Enel X, Mooney, Vodafone, Fastweb, Campari / Aperol, Snaitech):
  se un contratto vieta di citarli, toglili da `src/i18n/ui.ts`.
- I pacchetti di manutenzione non hanno prezzi pubblici: si chiede il listino.
