---
title: Negozi di una catena
slug: punti_vendita
file: punti_vendita.csv
var: negozi
righe: 800
idea: "800 punti vendita con il fatturato, la zona e il programma fedeltà. Il programma funziona? E dove apro il prossimo negozio?"
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `fatturato` | fatturato annuo del negozio, in migliaia di euro |
| `fedelta` | **1** se nel negozio è attivo il programma fedeltà, **0** altrimenti |
| `reddito_zona` | reddito medio della zona, in migliaia di euro |
| `popolazione` | residenti nel bacino del negozio, in migliaia |
| `concorrenti` | negozi concorrenti nel raggio di 1 km |
| `mq` | superficie di vendita, in metri quadri |
| `parcheggio` | **1** se ha un parcheggio, **0** altrimenti |

## Da dove viene

Sono **dati inventati per il corso**, generati con un programma e un seme fisso. Il fatturato dipende da reddito, popolazione, concorrenti, metri quadri e parcheggio. Il programma fedeltà non ha un effetto proprio, ma è stato attivato soprattutto nelle zone più ricche.

## Cosa ci si può chiedere

- I negozi con il programma fedeltà fatturano di più: è merito del programma?
- Quanto fatturato toglie un concorrente in più, a parità del resto?
- Che fatturato prevedo per una nuova sede, e di quanto posso sbagliare?
