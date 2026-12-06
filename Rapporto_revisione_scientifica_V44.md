# Atlante 3D – Stefano Albi | V44
## Revisione scientifica assistita: arto inferiore

Base V43. Esame preliminare delle 74 schede muscolari nelle regioni Anca, Coscia, Gamba e Piede: lettura dei campi di attacco, innervazione, azione, sinergia, antagonismo ed esercizio/allungamento. Confronto mirato dei campi modificati con riferimenti specialistici. Non equivale a verifica bibliografica di ogni campo di ogni scheda.

61 campi modificati in 41 record; 41 nuove stringhe distinte con traduzioni IT/EN/FR/DE/ZH/ES. Il registro CSV conserva il testo italiano precedente e quello nuovo in sei lingue. Relazioni funzionali inferite dalle azioni anatomiche, non da studi elettromiografici di ogni esercizio. Gli esercizi e gli allungamenti sono esempi didattici non prescrittivi, senza garanzia di isolamento muscolare.

### Riferimenti e motivazione delle correzioni
- StatPearls, Gluteus Medius Muscle, https://www.ncbi.nlm.nih.gov/books/NBK557509/ ; Neumann, Kinesiology of the Hip: A Focus on Muscular Actions, https://doi.org/10.2519/jospt.2010.3025 ; Kenhub, Hip joint, https://www.kenhub.com/en/library/anatomy/hip-joint : abduzione, rotazioni e sinergie glutee dipendenti dalla posizione; mobilità degli adduttori/rotatori dedotta dalle azioni.
- StatPearls, Thigh Muscles, https://www.ncbi.nlm.nih.gov/books/NBK482445/ ; Hamstring Muscle, https://www.ncbi.nlm.nih.gov/books/NBK546688/ ; Kenhub, Biceps femoris, https://www.kenhub.com/en/library/anatomy/biceps-femoris-muscle : distinzione dei capi e della loro innervazione; capo breve non attraversa l'anca.
- The Anatomy of the Articularis Genus Muscle and Its Relation to the Extensor Apparatus of the Knee, https://pmc.ncbi.nlm.nih.gov/articles/PMC6133144/ : evidenza diretta limitata per la funzione di retrazione della borsa sovrapatellare; corretta l'affermazione categorica e rimossi gli esempi non selettivi dalla relativa scheda.
- StatPearls, Leg Anterior Compartment, https://www.ncbi.nlm.nih.gov/books/NBK539725/ ; Leg Lateral Compartment, https://www.ncbi.nlm.nih.gov/books/NBK519526/ ; Leg Posterior Compartment, https://www.ncbi.nlm.nih.gov/books/NBK537340/ : distinzione tra dorsiflessione, inversione, eversione e flessione plantare; plantare non isolabile con certezza.
- StatPearls, Foot Muscles, https://www.ncbi.nlm.nih.gov/books/NBK539705/ ; Kenhub, Ankle and foot anatomy, https://www.kenhub.com/en/library/anatomy/ankle-and-foot-anatomy ; Lateral plantar muscles, https://www.kenhub.com/en/library/anatomy/lateral-muscles-of-the-sole-of-the-foot : distinzione dei movimenti dell'alluce, quinto dito e interossei; correzione del riferimento all'asse del secondo dito anziché alla mano.

### Verifiche informatiche
- 61 modifiche e relative sei traduzioni verificate nel database eseguito in Node.
- Sintassi degli script inline verificata con node --check.
- 2.911/2.914 associazioni confermate con l'inventario già esportato: muscoli/tendini 683/683, scheletro 277/277, articolazioni 413/413, nervi 582/582, vasi 673/676, organi 120/120, linfatico 163/163.
- Nessun campo vuoto nei nove campi delle 324 schede muscolari, nei campi presenti delle 123 schede ossee e 1.237 schede extra. Questo non prova accuratezza scientifica o completezza clinica.
- Nessun collaudo visivo 3D, su dispositivi reali o compilazione nativa eseguito.

### Limiti
Revisione parziale non certificata. Restano da verificare individualmente le schede e i campi non ancora revisionati, comprese le traduzioni da parte di esperti delle lingue. Tre nodi vascolari senza identificazione. Licenze, collaudo mobile, funzionamento offline e validazione specialistica indipendente ancora da completare. Non dichiarare una validazione scientifica al 100%.
