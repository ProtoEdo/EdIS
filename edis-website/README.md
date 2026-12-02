# EDIS® — Personal Website

Sito personale statico di Edoardo / EDIS, realizzato con HTML, CSS e JavaScript vanilla.

## Struttura

```text
edis-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── pages/
│   ├── about.html
│   ├── works.html
│   └── contact.html
├── assets/
│   └── images/
└── README.md
```

## Avvio locale

Non è necessario un processo di build. Puoi:
- aprire `index.html` direttamente nel browser; oppure
- usare l'estensione Live Server di VS Code.

## Personalizzazioni da fare

1. Rivedere il testo About: è un testo provvisorio e va reso più personale.
2. Aggiungere i progetti reali in `pages/works.html`.
3. Aggiungere link social effettivamente utilizzati.
4. Eventualmente aggiungere immagini originali in `assets/images/`.
5. Aggiornare title, description e Open Graph quando il sito sarà definitivo.

## GitHub Pages

1. Carica il contenuto di questa cartella nella root del repository.
2. Apri **Settings → Pages**.
3. Seleziona **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Salva e attendi il deploy.

Il sito usa percorsi relativi, quindi le pagine funzionano anche pubblicando il progetto in un repository GitHub Pages con URL del tipo `username.github.io/repository/`.

## Note tecniche

- Nessun framework o dipendenza JS.
- Google Fonts richiede connessione Internet.
- Il form contatti non è presente: il contatto avviene via `mailto:`.
- Il filtro progetti funziona nella pagina Works.
- Il menu mobile, scroll reveal e micro-interazione dell'hero sono gestiti in `js/main.js`.
- Le animazioni rispettano `prefers-reduced-motion`.
