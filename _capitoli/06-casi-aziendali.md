---
number: 6
title: "Casi aziendali: dalla domanda di business al modello"
sezione: 4
idea: "Conviene? Funziona? Chi chiamo? Lo compro? Dieci domande da manager, e dove cercare la risposta: in un coefficiente, in un p-value, in una previsione, in una soglia, in un albero, nel confronto tra due modelli."
slides_pdf: slide/lezione_6.pdf
slides_descr: "Per ogni caso: il contesto con i numeri dell'azienda, i dati, l'output del modello, i conti e la risposta"
notebook:
  - file: caso01_scaffale
    tipo: lezione
    titolo: "1 · Pago lo scaffale buono?"
    descr: "Un coefficiente per il margine: quanto vale uno scaffale migliore, e quale salto conviene"
    dataset: carseats
  - file: caso02_canali
    tipo: lezione
    titolo: "2 · Sposto budget da Google agli influencer?"
    descr: "Coefficienti a confronto e un canale che non è significativo"
    dataset: canali
  - file: caso03_fedelta
    tipo: lezione
    titolo: "3 · Il programma fedeltà funziona?"
    descr: "Un p-value a parità degli altri: l'effetto che sparisce"
    dataset: punti_vendita
  - file: caso04_assistente_ai
    tipo: lezione
    titolo: "4 · L'assistente AI fa risparmiare tempo?"
    descr: "Un coefficiente a parità degli altri: l'effetto resta, ma è un terzo"
    dataset: pratiche
  - file: caso05_nuova_sede
    tipo: lezione
    titolo: "5 · Apro a Bologna, a Verona o a Trieste?"
    descr: "Tre previsioni di fatturato, al netto dell'affitto"
    dataset: punti_vendita
  - file: caso06_ab_test
    tipo: lezione
    titolo: "6 · Lancio la nuova pagina di pagamento?"
    descr: "A/B test: p-value e odds ratio nella logistica, telefono contro computer"
    dataset: checkout
  - file: caso07_chi_chiamo
    tipo: lezione
    titolo: "7 · Chi chiamo per trattenerlo?"
    descr: "La matrice di confusione con un prezzo su ogni cella: il profitto per soglia"
    dataset: palestre
  - file: caso08_frodi
    tipo: lezione
    titolo: "8 · Blocco questo pagamento?"
    descr: "Evento raro e costi asimmetrici: la soglia la decidono i costi"
    dataset: pagamenti
  - file: caso09_dimissioni
    tipo: lezione
    titolo: "9 · Chi rischia di dimettersi?"
    descr: "Un albero letto come procedura, con la quota di pareggio"
    dataset: dipendenti
  - file: caso10_consulente
    tipo: lezione
    titolo: "10 · Compro il modello del consulente?"
    descr: "Due modelli sullo stesso test: il 99,9% era sul training"
    dataset: pagamenti
dati:
  - file: canali.csv
  - file: punti_vendita.csv
  - file: pratiche.csv
  - file: checkout.csv
  - file: pagamenti.csv
  - file: dipendenti.csv
  - file: carseats.csv
  - file: palestre.csv
dataset: [canali, punti_vendita, pratiche, checkout, pagamenti, dipendenti, carseats, palestre]
concepts_required: [regressione multipla, a parità degli altri, regressione logistica, odds ratio, matrice di confusione, soglia di classificazione, alberi di classificazione, training e test]
concepts_new: [dal coefficiente al ritorno economico, effetto e associazione, A/B test, soglia e costi degli errori, quota di pareggio, errore tipico di una previsione, confronto tra modelli con i costi]
---

- Quanto vale? Un coefficiente moltiplicato per un margine (casi 1 e 2)
- Funziona davvero? Leggere un effetto a parità degli altri (casi 3 e 4)
- Che cosa succederà? Una previsione vale quanto il suo errore (caso 5)
- Funziona? Un esperimento: l'A/B test (caso 6)
- Chi scelgo? Soglie e costi degli errori (casi 7 e 8)
- Che regole do? Un albero come procedura (caso 9)
- Mi fido? Il confronto tra due modelli sullo stesso test (caso 10)
