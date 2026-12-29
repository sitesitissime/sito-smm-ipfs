# Meridian Blue Orca

Il sito pubblico è statico. Per prepararlo con Node 24, usare `npm ci --ignore-scripts`,
`npm audit --audit-level=high`, `npm test` e `npm run build` in un checkout pulito.
Pubblicare solo la nuova directory `dist`. La build rifiuta una directory preesistente.
Le immagini e le pagine ammesse sono elencate in `scripts/public-site.mjs`.
I due disegni QR provengono dall'indice Git. Per cambiare destinazione modificare
`go/config.js` con un URL HTTPS. Verificare anche la leggibilità dei QR sostitutivi.

Per modificare il layout, avviare `npm run editor` e aprire direttamente
`http://127.0.0.1:4173/`. Le modifiche restano nel browser locale su quella porta.
La sessione dura un'ora. Per rinnovarla riaprire l'indirizzo dalla barra del browser.
Il server serve solo il pacchetto in memoria e i due file dell'editor. Non espone
scritture, upload o accesso alle cartelle di lavoro. Fermarlo con Ctrl+C.

Su un nuovo checkout copiare `scripts/pre-commit` in `.git/hooks/pre-commit` se libero,
rendendolo eseguibile su Unix. Mantenere gli altri hook. Il controllo si ripete in CI.
Le risorse JS e CSS hanno nomi derivati dal contenuto. Verificare dominio e vecchi
percorsi dopo ogni deploy. GitHub Pages applica la CSP tramite meta. Le direttive
solo HTTP, fra cui frame-ancestors, richiedono un livello di hosting che le supporti.

Per un rollback ricostruire gli asset dalla revisione funzionante e ripetere i controlli
con il workflow sicuro, senza ripristinare la vecchia copia indiscriminata del repository.
L'editor e gli script di servizio restano versionati senza segreti. Le credenziali locali
e le copie di ripristino non fanno parte del pacchetto Pages.
