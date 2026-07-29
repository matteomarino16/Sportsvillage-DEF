## 1. Panoramica Prodotto
Landing page premium e minimal per SportsVillage, centro sportivo con piscina e area bar/ristorante.
- Obiettivo: comunicare un’immagine “resort moderno”, aumentare richieste contatto e prenotazioni, valorizzare servizi e prezzi piscina.
- Target: famiglie, sportivi, coppie e clienti business per eventi privati, con attenzione a qualità e comfort.

## 2. Funzionalità Principali

### 2.1 Ruoli Utente
Non necessari: sito vetrina pubblico.

### 2.2 Moduli Funzionali
1. **Home (single page)**: header fisso, hero, sezioni informative, CTA, footer.
2. **Navigazione ancore**: collegamenti fluidi a sezioni (Home, Chi siamo, Servizi, Prezzi Piscina, Galleria, Contatti).
3. **Animazioni e micro-interazioni**: reveal allo scroll, navbar che cambia su scroll, hover premium.
4. **Galleria**: griglia responsive + lightbox in JavaScript.
5. **Contatti**: mappa Google via iframe + card info + form frontend.

### 2.3 Dettaglio Pagine
| Nome Pagina | Nome Modulo | Descrizione funzionalità |
|---|---|---|
| Home | Header fisso | Logo + menu con ancore, hamburger su mobile, stato “scrolled” |
| Home | Hero 100vh | Foto piscina + overlay blu, titolo, sottotitolo, 2 CTA, invito allo scroll |
| Home | Chi Siamo | Layout 2 colonne (immagine sx, testo dx) con card glass |
| Home | Servizi | Griglia cards “liquid glass” con icona/titolo/descrizione e hover |
| Home | Prezzi Piscina | 3 card glass con prezzo grande, lista inclusi, pulsante CTA |
| Home | Contatti | Layout 2 colonne: mappa + card info; form elegante sottostante |
| Home | Galleria | Griglia immagini con hover e apertura lightbox |
| Home | Footer | Logo, menu rapido, contatti, social, copyright |

## 3. Processo Principale
Flusso utente tipico:
1) Arrivo in hero → 2) Scorro e leggo “Chi Siamo” → 3) Valuto servizi e prezzi → 4) Guardo galleria → 5) Contatto via form/telefono/WhatsApp.

```mermaid
flowchart TD
  A["Atterraggio su Home"] --> B["Hero: valore + CTA"]
  B --> C["Scroll: Chi Siamo"]
  C --> D["Servizi: cards"]
  D --> E["Prezzi Piscina"]
  E --> F["Galleria: lightbox"]
  F --> G["Contatti: mappa + info + form"]
  B --> G
```

## 4. Design Interfaccia

### 4.1 Stile Visivo
- Palette: blu molto scuro come base, azzurri/celesti come accenti, bianco e trasparenze per dettagli.
- Estetica: premium, minimale, “liquid glass” (glassmorphism con blur, bordi luminosi, ombre morbide, angoli arrotondati).
- Tipografia: sans-serif moderna e prestigiosa (caricata via Google Fonts), gerarchia chiara con pochi livelli.
- Layout: editoriale pulito, molto spazio bianco; 2 colonne dove possibile anche su smartphone grandi (con soglie responsive calibrate).
- Interazioni: hover eleganti, scroll morbido, reveal progressivo; pulsanti con micro-animazioni.
- Icone: emoji come placeholder, facilmente sostituibili da SVG/icone custom.

### 4.2 Panoramica UI per Modulo
| Nome Pagina | Nome Modulo | Elementi UI |
|---|---|---|
| Home | Header | Barra vetro satinato, bordo luminoso, shadow soft, hamburger con drawer |
| Home | Hero | Overlay blu, testo centrato, CTA glass, indicatore scroll animato |
| Home | Chi Siamo | Immagine ampia + card testo glass con evidenziazioni |
| Home | Servizi | CSS Grid responsive, card con gradient/border glow, hover lift |
| Home | Prezzi | Card comparabili, prezzo grande, lista bullet, CTA coerente |
| Home | Contatti | Mappa in riquadro, card info glass, form con focus animati |
| Home | Galleria | Griglia immagini, hover zoom+luce, lightbox con swipe/keyboard |
| Home | Footer | Blu notte, griglia colonne, social brandizzati (FB/IG/WA) |

### 4.3 Responsive
- Desktop-first con adattamento mobile: layout 2 colonne fino a breakpoint sensati, evitando lo “stack” troppo presto su smartphone moderni.
- Tipografia fluida con clamp(), spaziature coerenti, touch target adeguati.
- Navigazione: hamburger + overlay menu su schermi piccoli, chiusura su click/ESC.
