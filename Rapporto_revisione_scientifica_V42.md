# Atlante 3D – Stefano Albi | V42
## Rapporto di revisione scientifica preliminare

Base: pacchetto V41 e inventario di 2.914 elementi. Revisione assistita da AI con consultazione di fonti anatomiche e biomeccaniche. Non equivale a certificazione da parte di un anatomista o a validazione clinica.

### Controlli eseguiti
- 324 schede muscolari: controllo automatico della presenza dei 9 campi anatomici e biomeccanici (2.916 valori non vuoti).
- 123 schede ossee e 1.237 schede extra: controllo automatico dell'assenza di valori vuoti nei campi descrittivi presenti. Non prova che le schede siano esaustive.
- 56 schede legamentose e 310 voci di tessuti presenti nel database; tali conteggi non equivalgono a schede uniche né a revisione specialistica.
- 2.911 associazioni su 2.914 elementi dell'inventario confermate con la funzione di associazione del programma, senza renderizzare il modello remoto. Tre elementi vascolari restano non identificati (????????, ?x.r, ?x.l).
- 34 campi corretti o precisati in 22 schede: 27 nuovi testi distinti, ciascuno in italiano, inglese, francese, tedesco, cinese semplificato e spagnolo. Verificata la presenza esatta delle traduzioni nel dizionario, non la loro validazione da specialisti madrelingua.
- Sintassi JavaScript verificata con Node. Nessun test su dispositivi reali o sui modelli 3D remoti.

### Correzioni principali e riferimenti consultati
- Deltoide e cuffia dei rotatori: distinzione tra muscolo selezionato e sinergici, chiarimento della stabilizzazione scapolare e gleno-omerale; precisazione dell'innervazione del sottoscapolare e dell'impossibilità di garantire l'isolamento nello stretching. Fonti: https://www.ncbi.nlm.nih.gov/books/NBK441844/ ; https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle ; https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/ ; https://pubmed.ncbi.nlm.nih.gov/2712327/ .
- Grande dorsale, bicipite, brachiale, tricipite: sinergici distinti e ruolo delle articolazioni attraversate. Fonti: https://www.ncbi.nlm.nih.gov/books/NBK554420/ ; https://www.ncbi.nlm.nih.gov/books/NBK536996/ ; https://www.ncbi.nlm.nih.gov/sites/books/NBK482410/ .
- Obliquo esterno: collaborazione con l'obliquo interno controlaterale per la rotazione del tronco. Fonti: https://pmc.ncbi.nlm.nih.gov/articles/PMC8913712/ ; https://www.kenhub.com/en/library/anatomy/the-lateral-abdominal-muscles .
- Ileopsoas: distinzione dell'innervazione del grande psoas e dell'iliaco. Fonte: https://www.ncbi.nlm.nih.gov/books/NBK531508/ .
- Quadricipite: distinzione del retto femorale biarticolare dai vasti monoarticolari, relazioni antagoniste e allungamento. Fonti: https://www.ncbi.nlm.nih.gov/books/NBK513334/ ; https://www.ncbi.nlm.nih.gov/books/NBK539897/ .
- Gastrocnemio e soleo: distinzione delle azioni alla caviglia e al ginocchio e precisazione dello stretching. Fonti: https://www.ncbi.nlm.nih.gov/books/NBK532946/ ; https://pubmed.ncbi.nlm.nih.gov/24922619/ .
- Sternocleidomastoideo: precisazione dell'azione unilaterale e bilaterale. Fonte: https://www.ncbi.nlm.nih.gov/books/NBK532881/ .
- Coronarie: origine nei rispettivi seni aortici e variabilità della dominanza. Fonte: https://pmc.ncbi.nlm.nih.gov/articles/PMC8200569/ .
- Dotto toracico: territori di drenaggio e variabilità dello sbocco. Fonti: https://www.ncbi.nlm.nih.gov/books/NBK513227/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11313251/ .

Il registro CSV documenta esattamente i campi modificati, con testo precedente e successivo. Le indicazioni di esercizio e allungamento sono esempi didattici, non prescrizioni riabilitative individuali; le fonti anatomiche supportano soprattutto le relazioni anatomiche e funzionali, non l'efficacia clinica degli esercizi suggeriti.

### Ancora da fare prima della commercializzazione
1. Revisione individuale di tutte le altre schede, incluse denominazioni latine, varianti, punti di attacco, decorso, drenaggio e traduzioni specialistiche.
2. Verifica delle schede generiche o condivise tra muscoli con ruoli differenti; revisione delle raccomandazioni di esercizio e quiz.
3. Controllo visivo della corrispondenza tra le geometrie 3D e le descrizioni, inclusi i tre elementi senza nome.
4. Revisione indipendente da parte di un esperto di anatomia e biomeccanica, con tracciabilità delle fonti per singola scheda; revisione linguistica madrelingua.
5. Test su iPhone/Android e verifica delle licenze di distribuzione commerciale.

Stato: revisione scientifica parziale, non certificata. Non presentare l'app come scientificamente validata al 100%.
