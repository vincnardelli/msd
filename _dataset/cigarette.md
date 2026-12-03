---
title: Sigarette negli Stati Uniti
slug: cigarette
file: cigarette.csv
var: cig
righe: 528
idea: Il consumo di sigarette nei 48 stati continentali degli Stati Uniti, dal 1985 al 1995. Le tasse fanno fumare meno?
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `state`, `year` | lo stato e l'anno: una riga è uno stato in un anno |
| `packpc` | i pacchetti di sigarette venduti in un anno, per abitante |
| `taxs` | le tasse su un pacchetto, comprese le imposte sulle vendite, in centesimi di dollaro |
| `tax` | le tasse su un pacchetto senza le imposte sulle vendite, in centesimi |
| `avgprs` | il prezzo medio di un pacchetto, tasse comprese, in centesimi |
| `income` | il reddito totale dello stato, in migliaia di dollari (non per abitante) |
| `pop` | la popolazione dello stato |
| `cpi` | l'indice dei prezzi al consumo |

## Da dove viene

È il dataset `Cigarette` del pacchetto R *Ecdat* (Baltagi): 48 stati per 11 anni, 528 righe. Sono gli stessi dati degli alberi di regressione del corso 2024-25.

## Cosa ci si può chiedere

- Dove le tasse sono più alte si vendono meno pacchetti?
- La relazione è una retta, o va a gradini?
- Prevede meglio un albero di regressione o una regressione lineare?
