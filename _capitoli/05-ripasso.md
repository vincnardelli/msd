---
number: 5
title: "Ripasso: dalla domanda al modello"
sezione: 4
idea: "Tutto il programma su un solo caso: la stessa base dati, una y numerica e una sì/no, la retta e la logistica contro gli alberi, sui dati che il modello non ha visto."
slides_pdf: slide/lezione_5.pdf
slides_descr: "Mappa del corso, il percorso di ogni analisi, come si leggono i modelli, metriche e scelta del modello, il caso delle palestre"
notebook:
  - file: ripasso_palestre
    tipo: lezione
    titolo: "Le palestre: quanto spende un abbonato, chi non rinnova"
    descr: "Selezione delle variabili, retta e albero di regressione; poi cambia la y: logistica e albero di classificazione. Training e test solo per gli alberi"
    dataset: palestre
dati:
  - file: palestre.csv
dataset: [palestre]
concepts_required: [regressione multipla, a parità degli altri, R² aggiustato, regressione logistica, odds ratio, AIC, alberi di regressione e classificazione, training e test, matrice di confusione]
concepts_new: [scegliere il modello dalla y, selezione delle variabili, valutare un albero sul test, costo degli errori]
---

- La mappa del corso: y numerica o sì/no, modello che si legge o modello flessibile
- Il percorso di ogni analisi, dalla domanda di business alla decisione
- Leggere i modelli: il summary della regressione, la logistica dai coefficienti alla probabilità, gli alberi
- Valutare e scegliere: training e test, MSE, matrice di confusione e metriche, soglia e costi
- Il caso delle palestre: la stessa base dati per una regressione e una classificazione
- Verso l'esame: come rispondere a una domanda e gli errori più frequenti
