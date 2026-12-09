---
title: Pagamenti digitali e frodi
slug: pagamenti
file: pagamenti.csv
var: pagamenti
righe: 30000
idea: "30.000 transazioni di una società di pagamenti, 170 delle quali erano frodi. Quando conviene bloccare?"
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `frode` | **1** se la transazione era una frode, **0** altrimenti |
| `importo` | importo, in euro |
| `notte` | **1** se fatta tra mezzanotte e le 6, **0** altrimenti |
| `estero` | **1** se fatta da un altro paese, **0** altrimenti |
| `nuovo_dispositivo` | **1** se fatta da un dispositivo mai usato prima, **0** altrimenti |
| `mesi_conto` | anzianità del conto, in mesi |

## Da dove viene

Sono **dati inventati per il corso**, generati con un programma e un seme fisso. Le frodi sono un evento raro, lo 0,57%. Sono più probabili con un dispositivo nuovo, dall'estero, di notte, con importi alti e su conti aperti da poco.

## Cosa ci si può chiedere

- Che cosa rende sospetto un pagamento?
- Un modello che non blocca mai ha il 99,4% di accuratezza: perché non serve?
- Se una frode costa 400 € e un blocco sbagliato 10 €, quale soglia conviene?
- Un albero senza limite di profondità è migliore della logistica, su transazioni nuove?
