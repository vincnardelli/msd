---
title: Dentro un albero di regressione
slug: albero-regressione
capitolo: 4
ordine: 1
question: Quanto venderà un negozio? Segui le domande dell’albero e scopri da dove viene la previsione nella foglia.
ready: true
altezza: 1000
dataset: [carseats]
---

Un percorso in quattro passaggi, nello stile delle esplorazioni CIA, sui dati **Carseats**.

1. **Come impara.** Muovi la soglia di prezzo o pubblicità; osserva le medie dei due gruppi e il RSS. Scegli una profondità da 1 a 4: l’animazione cerca la soglia alla radice, poi ripete la ricerca nei nodi successivi, mostrando solo i rami già costruiti. Puoi procedere anche un passaggio alla volta.
2. **Dentro l’albero.** Segui il negozio dalla radice alla foglia; collega domande, regioni e vendite previste. Confronta profondità 1, 2 e 3 e prova le domande di business.
3. **Train e test.** Confronta il MSE e le vendite osservate e previste su negozi nuovi al crescere della profondità.
4. **La foresta.** Aggiungi fino a 20 alberi, confronta le loro prime domande e osserva la media delle previsioni per uno stesso negozio.

**320 negozi di training e 80 di test**, separati con seme 17. Le divisioni e i modelli sono stimati solo sul training. Le profondità sono prefissate per il confronto didattico: il test non serve a scegliere il modello. La foresta illustrativa usa 20 alberi; è distinta dalla foresta di 300 alberi confrontata nelle slide.
