---
title: Università private e pubbliche
slug: college
file: college.csv
var: college
righe: 777
idea: 777 università degli Stati Uniti, con rette, costi e docenti. Da cosa si riconosce un'università privata?
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `Private` | **1** se l'università è privata, **0** se è pubblica |
| `Outstate` | la retta annua per chi viene da un altro stato, in dollari |
| `RoomBoard` | il costo annuo di vitto e alloggio, in dollari |
| `PhD` | la percentuale di docenti con un dottorato |
| `Apps`, `Accept`, `Enroll` | domande di iscrizione ricevute, accettate e iscritti effettivi |
| `Top10perc`, `Top25perc` | percentuale di nuovi studenti tra il 10% e il 25% migliori delle superiori |
| `F.Undergrad`, `P.Undergrad` | studenti a tempo pieno e a tempo parziale |
| `Books`, `Personal`, `Expend` | spese stimate per libri, spese personali, spesa per studente |
| `Terminal`, `S.F.Ratio`, `perc.alumni`, `Grad.Rate` | docenti con il titolo più alto, studenti per docente, ex studenti che donano, tasso di laurea |

## Da dove viene

È il dataset `College` di **An Introduction to Statistical Learning** (James, Witten, Hastie, Tibshirani): dati dello US News and World Report del 1995. Nell'originale `Private` è scritta `Yes`/`No` e la colonna del vitto e alloggio si chiama `Room.Board`: nel file del corso `Private` è già **0/1** e la colonna si chiama `RoomBoard`, così si usano direttamente nella regressione logistica e negli alberi di classificazione.

## Cosa ci si può chiedere

- Le università private hanno rette più alte? Di quanto?
- Bastano la retta e la percentuale di docenti con dottorato per riconoscere una privata?
- Prevede meglio un albero di classificazione o una regressione logistica?
