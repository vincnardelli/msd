---
title: Dentro un albero di classificazione
slug: albero-classificazione
capitolo: 4
ordine: 2
question: Il cliente andrà in default? Segui il percorso dall’osservazione alla probabilità e alla classe prevista.
ready: true
altezza: 1060
dataset: [default]
---

Un percorso in quattro passaggi, nello stile delle esplorazioni CIA, sui dati **Default**.

1. **Come impara.** Muovi la soglia di saldo o reddito e osserva le quote di default. Scegli una profondità da 1 a 4: la ricerca animata minimizza il Gini nel nodo corrente, crea i rami e continua nei gruppi ottenuti. Puoi procedere anche un passaggio alla volta.
2. **Dentro l’albero.** Segui un cliente fino alla foglia: la quota di default diventa una probabilità, poi la soglia di classificazione la trasforma in una decisione.
3. **Train e test.** Confronta le probabilità su clienti nuovi con il Brier score, la media degli errori quadratici rispetto all’esito 0/1. Cambia la soglia e leggi falsi allarmi e default mancati nella matrice di confusione.
4. **La foresta.** Combina fino a 20 alberi: la probabilità della foresta è la media delle probabilità dei singoli alberi.

**8.000 clienti di training e 2.000 di test**, separati in modo stratificato con seme 17. Il grafico dei punti mostra 900 clienti di training; tutti i calcoli usano i campioni completi. Le profondità sono prefissate per il confronto didattico: il test non serve a scegliere profondità o soglia.
