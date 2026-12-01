---
number: 4
title: "Prevedere con gli alberi"
sezione: 3
idea: "Dividere i dati con poche domande, leggere una previsione e capire come l’albero la costruisce."
slides_pdf: slide/lezione_4.pdf
slides_descr: "Alberi di regressione e classificazione: crescita, train e test, random forest"
notebook:
  - file: alberi_regressione
    tipo: lezione
    titolo: Prevedere le vendite con un albero
    descr: "Un albero semplice sui dati Carseats, poi training e test: MSE, RSS e confronto con un albero profondo"
    dataset: carseats
  - file: alberi_classificazione
    tipo: lezione
    titolo: Prevedere il default con un albero
    descr: "Una domanda, più split, probabilità e classi; poi training e test, matrice di confusione e soglie"
    dataset: default
explorations: [albero-regressione, albero-classificazione]
dataset: [carseats, default]
dati:
  - file: carseats.csv
  - file: default.csv
concepts_required: [regressione lineare semplice, regressione logistica, soglia di classificazione]
concepts_new: [alberi di regressione, alberi di classificazione, split e foglie, partizione dello spazio, impurità di Gini, profondità dell’albero, train e test, sovradattamento, random forest]
---

- Alberi di regressione: soglie, regioni e media della risposta nella foglia.
- Alberi di classificazione: frequenze delle classi, probabilità stimata e soglia di decisione.
- Leggere lo stesso modello nell’albero e nel grafico delle regioni.
- Costruire l’albero un nodo alla volta e osservare come cambia la suddivisione con la profondità.
- Separare training e test e confrontare gli errori su dati già visti e osservazioni nuove.
- Combinare più alberi e leggere la previsione media di una foresta.
