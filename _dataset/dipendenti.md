---
title: Dimissioni in un'azienda di consulenza
slug: dipendenti
file: dipendenti.csv
var: dipendenti
righe: 3000
idea: "3.000 dipendenti, l'11% dei quali si è dimesso nell'anno. Con chi conviene parlare prima che se ne vada?"
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `dimissioni` | **1** se si è dimesso nell'anno, **0** altrimenti |
| `anni_azienda` | anni di anzianità in azienda |
| `straordinari` | ore di straordinario al mese |
| `stipendio_mercato` | stipendio rispetto al mercato, in percentuale: negativo se è pagato meno |
| `smart_working` | giorni di lavoro da casa alla settimana, da 0 a 3 |
| `promosso` | **1** se promosso negli ultimi tre anni, **0** altrimenti |
| `eta` | età, in anni |

## Da dove viene

Sono **dati inventati per il corso**, generati con un programma e un seme fisso. Le dimissioni salgono con gli straordinari e scendono con lo stipendio, l'anzianità, lo smart working e le promozioni. Chi fa molti straordinari ed è pagato sotto mercato se ne va quasi sempre; l'età non conta.

## Cosa ci si può chiedere

- Quali regole semplici individuano i dipendenti più a rischio?
- Se sostituire una persona costa 18.000 € e un intervento 2.000 €, da quale rischio in su conviene intervenire?
- Quanto fa risparmiare un piano di retention mirato?
