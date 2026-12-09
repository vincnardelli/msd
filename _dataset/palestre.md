---
title: Abbonati di una catena di palestre
slug: palestre
file: palestre.csv
var: palestre
righe: 1000
idea: 1.000 abbonati, con la spesa dell'anno e se hanno rinnovato. Quanto spende un abbonato? Chi se ne andrà?
---

## Cosa contiene

| colonna | cosa misura |
|---|---|
| `spesa_annua` | quanto ha speso l'abbonato nell'anno, in euro: abbonamento e servizi extra |
| `abbandono` | **1** se a fine anno non ha rinnovato, **0** se ha rinnovato |
| `eta` | età, in anni |
| `anni_iscritto` | da quanti anni è iscritto |
| `ingressi_mese` | quante volte viene in palestra, in media, al mese |
| `distanza_km` | distanza tra casa e palestra, in km |
| `reclami` | reclami fatti durante l'anno |
| `premium` | **1** se ha l'abbonamento Premium, **0** se Base |
| `promo` | **1** se si è iscritto con una promozione, **0** altrimenti |

## Da dove viene

Sono **dati inventati per il corso**, generati con un programma e un seme fisso. Le stesse righe servono per due domande diverse: `spesa_annua` per la **regressione**, `abbandono` (già 0/1) per la **classificazione**.

Gli effetti sono costruiti per avere un senso economico. La spesa sale con il Premium, con gli ingressi e con gli anni di iscrizione, e scende con la promozione e con i reclami. L'abbandono sale con i reclami e con la promozione, e scende con gli anni di iscrizione e con gli ingressi; chi viene quasi mai, e chi è nuovo e si è già lamentato, se ne va quasi sempre. Età e distanza non hanno un effetto diretto: la distanza conta solo perché chi abita lontano viene meno.

## Cosa ci si può chiedere

- Quanto vale, in euro all'anno, un abbonato Premium rispetto a uno Base, a parità del resto?
- La distanza conta? Da sola, e a parità di ingressi?
- Un reclamo in più di quanto cambia la probabilità di non rinnovare?
- Per prevedere chi se ne va, meglio la logistica o un albero? Dipende dai costi degli errori?
