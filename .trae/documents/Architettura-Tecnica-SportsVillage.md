## 1. Disegno dell’Architettura
Sito statico single-page con HTML/CSS/JavaScript (Vanilla), senza backend.

```mermaid
flowchart LR
  U["Utente (Browser)"] --> H["index.html"]
  H --> C["style.css"]
  H --> J["script.js"]
  H --> X["Google Maps (iframe)"]
```

## 2. Descrizione Tecnologie
- Frontend: HTML5 + CSS3 + JavaScript Vanilla (ES2020)
- Asset: immagini placeholder (URL esterni o data-driven), font da Google Fonts
- Backend: Nessuno (form solo UI)
- Dati: contenuti statici nel markup (testi, prezzi, contatti) + dataset JS per galleria (opzionale)

## 3. Definizione Route
| Route | Scopo |
|---|---|
| / | Landing page single-page con ancore interne |

## 4. Definizione Componenti Frontend (a livello di file)
- index.html: struttura semantica, sezioni con id per ancore, markup per cards, form e lightbox.
- style.css: design system (CSS variables), layout (grid/flex), glassmorphism, animazioni CSS, responsive.
- script.js: interazioni (hamburger menu, scroll morbido, navbar su scroll, reveal allo scroll via IntersectionObserver, lightbox galleria, micro-animazioni pulsanti).

## 5. Considerazioni Accessibilità e UX
- Navigazione tastiera: menu e lightbox chiudibili con ESC; focus visibile e coerente.
- Preferenze utente: rispetto di `prefers-reduced-motion` (riduzione animazioni non essenziali).
- Performance: immagini in lazy-loading dove possibile; effetti blur e shadow ottimizzati e limitati alle aree card.
