# KUBO Design — Interior & Garden

Sito di KUBO Design Studio. KUBO è un progetto di [KOLRS Studio](https://kolrs.studio).

Sito statico: HTML, CSS e JavaScript, senza build. La Home usa three.js (da CDN) per la scena 3D.

## Pagine
| File | Pagina |
|---|---|
| `index.html` | Home (scena 3D interattiva) |
| `studio.html` | Lo studio |
| `servizi.html` | Servizi |
| `metodo.html` | Il metodo |
| `progetti.html` | Progetti |
| `contatti.html` | Prenota la call (form con invio via mail) |
| `interior-design-torino.html`, `giardini-terrazzi-torino.html`, `uffici-negozi-ristoranti-torino.html` | Pagine per la ricerca locale |
| `en/` | Versione inglese: home, tre pagine servizi, privacy (collegate con `hreflang`) |
| `privacy.html`, `cookie.html` | Informative |

## Struttura
- `kubo.css`, `kubo.js` — stile, header/menu/footer e modalità Privati/Business condivisi
- `consent.js` — banner cookie; carica Google Analytics (`G-E6EYXXT2HH`) solo dopo il consenso
- `projects.js` — elenco progetti (pagina Progetti e "Progetti in evidenza" in Home)
- `img/` — immagini per pagina (`st` studio, `sv` servizi, `me` metodo, `pr` progetti)
- `models/`, `people/`, `tex/` — modelli 3D, persone e texture della scena

## Vedere il sito in locale
Serve un piccolo server (i modelli 3D si caricano via `fetch`):

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Pubblicazione
Funziona così com'è su GitHub Pages, Netlify o Vercel (cartella principale, nessun comando di build).
