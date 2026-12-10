---
title: A/B test sulla pagina di pagamento
slug: checkout
file: checkout.csv
var: visite
righe: 20000
idea: "20.000 visite a un e-commerce: a ciascuna, a caso, la pagina di pagamento vecchia o la nuova. La nuova fa comprare di più?"
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `acquisto` | **1** se la visita si è chiusa con un acquisto, **0** altrimenti |
| `nuova_pagina` | **1** se ha visto la nuova pagina, **0** la vecchia; assegnata a caso |
| `mobile` | **1** se la visita è da telefono, **0** da computer |
| `cliente_abituale` | **1** se aveva già comprato, **0** se è nuovo |
| `carrello` | valore del carrello, in euro |

## Da dove viene

Sono **dati inventati per il corso**, generati con un programma e un seme fisso. La pagina è assegnata a caso, come in un vero A/B test: la differenza di acquisti si può leggere come effetto della pagina. L'effetto c'è solo sulle visite da telefono.

## Cosa ci si può chiedere

- La nuova pagina aumenta gli acquisti? Di quanto, in odds e in probabilità?
- L'effetto è lo stesso da telefono e da computer?
- Con 600.000 visite l'anno, quanto vale il lancio?
