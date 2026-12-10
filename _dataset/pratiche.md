---
title: Pratiche di sinistro e assistente AI
slug: pratiche
file: pratiche.csv
var: pratiche
righe: 3000
idea: "3.000 pratiche di una compagnia di assicurazioni, alcune lavorate con un assistente AI. Quanto tempo fa risparmiare davvero?"
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `minuti` | minuti di lavorazione della pratica |
| `usa_ai` | **1** se lavorata con l'assistente AI, **0** altrimenti |
| `complessita` | complessità della pratica, da 1 (semplice) a 5 |
| `documenti` | numero di documenti allegati |
| `anni_esperienza` | anni di esperienza del liquidatore |

## Da dove viene

Sono **dati inventati per il corso**, generati con un programma e un seme fisso. L'assistente fa risparmiare alcuni minuti a pratica, ma viene usato soprattutto sulle pratiche semplici e da chi ha meno anzianità: la differenza grezza è molto più grande dell'effetto vero.

## Cosa ci si può chiedere

- Di quanto si accorcia una pratica con l'assistente, a parità di complessità?
- Perché il confronto semplice dà un numero così diverso?
- Con 120 pratiche al mese e un costo di 30 € l'ora, la licenza si ripaga?
