# Center for Dance Arts II

An elegant, ballet-inspired website for the Center for Dance Arts II dance studio.

## Pages

- **Home** (`index.html`) — hero, studio story, and program overview
- **Gallery** (`gallery.html`) — photo gallery with lightbox (elegant SVG placeholders until studio photography is added)
- **Schedule** (`schedule.html`) — weekly class schedule with style filters
- **Register** (`register.html`) — class registration with validation and a live cost summary
- **Pay Balance** (`payments.html`) — family account lookup, transaction ledger, and payment form

## Running locally

It's a fully static site — no build step. Open `index.html` directly, or serve it:

```powershell
# any static server works, e.g.
python -m http.server 8000
# then visit http://localhost:8000
```

## How registration & payments work (demo)

The class catalog lives in `js/classes.js`. Registering a student creates a family
account keyed by the guardian's email and posts the registration fee plus first-month
tuition as charges. The payments page looks up that account, shows the ledger, and
accepts a demo card payment (Luhn-validated, never stored or transmitted).

All data is kept in the browser's `localStorage` (`js/store.js`). To take this to
production, replace the functions in `store.js` with API calls and swap the card
fields for a PCI-compliant processor such as Stripe Elements or Square.

## Design

- Type: Cormorant Garamond (display) + Jost (body), via Google Fonts
- Palette: ivory, blush, rose-clay, charcoal, antique gold
- No frameworks or dependencies — hand-written HTML/CSS/JS
