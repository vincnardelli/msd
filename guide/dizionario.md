---
layout: page
title: Dizionario Python-R
permalink: /guide/dizionario
parent: Guide
nav_order: 3
---

# 📖 Dizionario Python-R
{:.no_toc}

Per ogni cosa che vuoi fare, come si scrive in **Python** (il comando di riferimento del corso) e come si scrive in **R**, utile se li conosci entrambi.

<div class="slide-dl">
  <a class="slide-dl__box" href="{{ site.baseurl }}/guide/dizionario.pdf" download>
    <span class="slide-dl__icon">PDF</span>
    <span class="slide-dl__txt"><span class="slide-dl__t">Dizionario Python-R</span><span class="slide-dl__d">17 pagine, da tenere accanto al notebook</span></span>
    <span class="slide-dl__btn">Scarica ↓</span>
  </a>
</div>

1. TOC
{:toc}

## Gli strumenti

Come in R, anche in Python prima di usare i pacchetti bisogna importarli. Le librerie del corso:

| serve a | libreria | si importa con |
|---|---|---|
| tabelle di dati | polars | `import polars as pl` |
| radici, logaritmi, numeri casuali | math, random | `import math`, `import random` |
| grafici | plotnine | `from plotnine import *` |
| modelli | statsmodels, scikit-learn | — |

plotnine funziona come ggplot2 di R: un grafico si costruisce aggiungendo pezzi con `+`. Se Colab non lo trova: `!pip install plotnine`.

Gli esempi usano un dataframe generico chiamato `dataframe`, letto da `file.csv`: `colonna`, `colonna1`, `colonna2` e `colonna3` sono colonne numeriche, `gruppo` è una colonna di categorie e `data` una colonna di date. Al posto di questi nomi metti quelli del tuo file.

```python
import math
import random
import polars as pl
from plotnine import *

x = [10, 20, 30, 40, 50]
l = {"a": 1, "b": 2}
dataframe = pl.read_csv("file.csv", try_parse_dates=True)
a = pl.DataFrame({"k": [1, 2, 3], "u": [1.0, 2.0, 3.0]})
b = pl.DataFrame({"k": [1, 2, 4], "v": [10.0, 20.0, 40.0]})
```

In R era:

```r
library(dplyr)
library(ggplot2)
library(readxl)

x <- c(10, 20, 30, 40, 50)
l <- list(a = 1, b = 2)
dataframe <- read.csv("file.csv")
a <- data.frame(k = c(1, 2, 3), u = c(1, 2, 3))
b <- data.frame(k = c(1, 2, 4), v = c(10, 20, 40))
```

## Valori e operazioni

| cosa vuoi fare | Python | in R |
|---|---|---|
| assegnare un valore | `y = 5` | `y <- 5` |
| stampare | `print(y)` | `print(y)` |
| testo con dei valori dentro | `f"totale: {y}"` | `paste0("totale: ", y)` |
| vedere la classe | `type(y)` | `class(y)` |
| vero / falso | `True`, `False` | `TRUE`, `FALSE` |
| valore nullo | `None` | `NULL` |
| uguale, diverso | `y == 5`, `y != 5` | `y == 5`, `y != 5` |
| elevazione a potenza | `2 ** 3` | `2^3` |
| arrotondare | `round(3.14159, 2)` | `round(3.14159, 2)` |
| radice, esponenziale, logaritmo | `math.sqrt(16)`, `math.exp(1)`, `math.log(10)` | `sqrt(16)`, `exp(1)`, `log(10)` |

## Liste e dizionari

| cosa vuoi fare | Python | in R |
|---|---|---|
| una lista di valori | `[10, 20, 30]` | `c(10, 20, 30)` |
| contare quanti elementi | `len(x)` | `length(x)` |
| il primo elemento | `x[0]` | `x[1]` |
| l'ultimo elemento | `x[-1]` | `x[length(x)]` |
| i primi tre elementi | `x[:3]` | `x[1:3]` |
| aggiungere un elemento in fondo | `x.append(60)` | `x <- c(x, 60)` |
| controllare se un elemento è contenuto | `30 in x` | `30 %in% x` |
| i numeri da 1 a 5 | `list(range(1, 6))` | `1:5` |
| somma, massimo, minimo | `sum(x)`, `max(x)`, `min(x)` | `sum(x)`, `max(x)`, `min(x)` |
| un'operazione su tutti i valori | `pl.Series(x) * 2` | `x * 2` |
| calcolare la media | `pl.Series(x).mean()` | `mean(x)` |
| coppie nome/valore | `{"a": 1, "b": 2}` | `list(a = 1, b = 2)` |
| leggere un valore dal nome | `l["a"]` | `l$a` |

> **Attenzione.** In Python si conta da 0: il primo elemento è `x[0]`.

## Decidere, ripetere, scrivere una funzione

```python
voto = 21
if voto >= 18:
    esito = "Promosso"
else:
    esito = "Bocciato"

rendimenti = [0.01, -0.02, 0.03]
totale = 0
for r in rendimenti:
    totale = totale + r

def valore_futuro(capitale, tasso=0.02, anni=1):
    return capitale * (1 + tasso) ** anni
```

> **Attenzione.** Dopo `if`, `else`, `for` e `def` ci vogliono i **due punti**, e le righe che stanno "dentro" si spostano a destra di quattro spazi. Per scrivere "altrimenti se" si scrive `elif`.

In R era:

```r
voto <- 21
if (voto >= 18) {
  esito <- "Promosso"
} else {
  esito <- "Bocciato"
}

rendimenti <- c(0.01, -0.02, 0.03)
totale <- 0
for (r in rendimenti) {
  totale <- totale + r
}

valore_futuro <- function(capitale, tasso = 0.02, anni = 1) {
  return(capitale * (1 + tasso)^anni)
}
```

## Pacchetti e file

| cosa vuoi fare | Python | in R |
|---|---|---|
| installare un pacchetto | `!pip install pkg` | `install.packages("pkg")` |
| caricare un pacchetto | `import polars as pl` | `library(dplyr)` |
| leggere un CSV | `pl.read_csv("file.csv")` | `read.csv("file.csv")` |
| CSV con una colonna di date | `pl.read_csv("file.csv", try_parse_dates=True)` | `dataframe$data <- as.Date(dataframe$data)` |
| CSV con `;` e virgola decimale | `pl.read_csv("file.csv", separator=";", decimal_comma=True)` | `read.csv2("file.csv")` |
| leggere un Excel | `pl.read_excel("file.xlsx")` | `read_excel("file.xlsx")` |
| salvare in CSV | `dataframe.write_csv("output.csv")` | `write.csv(dataframe, "output.csv", row.names = FALSE)` |

> **Nota.** In Colab un file si carica dall'icona della cartella, a sinistra; sparisce quando chiudi la sessione. Se `read_excel` dà errore: `!pip install fastexcel`.

## Guardare e selezionare i dati

Una tabella si chiama *DataFrame*. I comandi si scrivono **dopo** il nome del dataframe, con un punto: `dataframe.head()`.

| cosa vuoi fare | Python | in R |
|---|---|---|
| prime righe | `dataframe.head()` | `head(dataframe)` |
| quante righe e colonne | `dataframe.shape` | `dim(dataframe)` |
| nomi delle colonne | `dataframe.columns` | `names(dataframe)` |
| summary | `dataframe.describe()` | `summary(dataframe)` |
| una colonna | `dataframe["colonna"]` | `dataframe$colonna` |
| indicare una colonna dentro un comando | `pl.col("colonna")` | `colonna` (dentro i comandi di dplyr) |
| più colonne | `dataframe.select("colonna1", "colonna2")` | `select(dataframe, colonna1, colonna2)` |
| togliere una colonna | `dataframe.drop("colonna")` | `select(dataframe, -colonna)` |
| filtrare le righe | `dataframe.filter(pl.col("colonna1") > 35)` | `filter(dataframe, colonna1 > 35)` |
| filtrare con due condizioni | `dataframe.filter(pl.col("colonna1") > 35, pl.col("gruppo") == "valore")` | `filter(dataframe, colonna1 > 35, gruppo == "valore")` |
| contare per categoria | `dataframe["gruppo"].value_counts()` | `table(dataframe$gruppo)` |
| raggruppare le righe per categoria | `gruppi = dataframe.group_by("gruppo")` | `gruppi <- group_by(dataframe, gruppo)` |
| calcolare la media in ciascun gruppo | `gruppi.agg(media=pl.col("colonna").mean())` | `summarise(gruppi, media = mean(colonna))` |

## Trasformare e riassumere i dati

*Trasformare* significa modificare la struttura o i valori di una tabella; *riassumere* significa ricavare pochi valori da molte osservazioni, per esempio una media per ogni gruppo.

| cosa vuoi fare | Python | in R |
|---|---|---|
| creare una colonna (es. con il doppio dei valori di una esistente) | `dataframe.with_columns(nuova=pl.col("colonna") * 2)` | `mutate(dataframe, nuova = colonna * 2)` |
| rinominare una colonna | `dataframe.rename({"colonna": "nuovo_nome"})` | `rename(dataframe, nuovo_nome = colonna)` |
| ordinare dal più grande | `dataframe.sort("colonna", descending=True)` | `arrange(dataframe, desc(colonna))` |
| contare i valori nulli | `dataframe["colonna"].null_count()` | `sum(is.na(dataframe$colonna))` |
| togliere le righe con valori nulli | `dataframe.drop_nulls()` | `na.omit(dataframe)` |
| media per gruppo | `dataframe.group_by("gruppo").agg(pl.col("colonna").mean())` | `dataframe %>% group_by(gruppo) %>% summarise(mean(colonna))` |
| unire due tabelle per una colonna comune | `a.join(b, on="k", how="left")` | `left_join(a, b, by = "k")` |
| mettere una tabella sotto l'altra | `pl.concat([a, a])` | `bind_rows(a, a)` |

> **Nota.** In Polars `null` indica un valore mancante; `NaN` è un valore numerico speciale e non viene contato da `null_count()` né eliminato da `drop_nulls()`. In R `is.na()` riconosce sia `NA` sia `NaN`: i comandi nelle due colonne non sono quindi equivalenti in presenza di `NaN`.

**Più passaggi uno dopo l'altro.** Si mettono in fila con i punti, uno per riga; le parentesi esterne servono solo per poter andare a capo. In R si usa `%>%`.

```python
(
    dataframe
    .filter(pl.col("colonna1") > 50)
    .group_by("gruppo")
    .agg(pl.col("colonna2").mean())
)
```

In R era:

```r
dataframe %>%
  filter(colonna1 > 50) %>%
  group_by(gruppo) %>%
  summarise(mean(colonna2))
```

## Statistiche descrittive

### Su una colonna

| cosa vuoi fare | Python | in R |
|---|---|---|
| media | `dataframe["colonna"].mean()` | `mean(dataframe$colonna)` |
| mediana | `dataframe["colonna"].median()` | `median(dataframe$colonna)` |
| minimo, massimo | `dataframe["colonna"].min()`, `dataframe["colonna"].max()` | `min(dataframe$colonna)`, `max(dataframe$colonna)` |
| deviazione standard | `dataframe["colonna"].std()` | `sd(dataframe$colonna)` |
| varianza | `dataframe["colonna"].var()` | `var(dataframe$colonna)` |
| quantile (es. primo quartile) | `dataframe["colonna"].quantile(0.25, interpolation="linear")` | `quantile(dataframe$colonna, 0.25)` |
| quanti sono negativi | `(dataframe["colonna"] < 0).sum()` | `sum(dataframe$colonna < 0)` |
| somma cumulata | `dataframe["colonna"].cum_sum()` | `cumsum(dataframe$colonna)` |
| rendimento composto | `(1 + dataframe["colonna"]).product() - 1` | `prod(1 + dataframe$colonna) - 1` |

> **Attenzione.** Per i quantili polars, se non glielo dici, prende il valore osservato più vicino; R invece fa una media tra i due valori vicini. Con `interpolation="linear"` i risultati coincidono con R. Vale anche per `describe()`: le righe 25%, 50% e 75% tornano come in R con `dataframe.describe(interpolation="linear")`.

### Tra più colonne

| cosa vuoi fare | Python | in R |
|---|---|---|
| covarianza tra due colonne | `dataframe.select(pl.cov("colonna1", "colonna2"))` | `cov(dataframe$colonna1, dataframe$colonna2)` |
| correlazione tra due colonne | `dataframe.select(pl.corr("colonna1", "colonna2"))` | `cor(dataframe$colonna1, dataframe$colonna2)` |
| matrice di correlazione | `dataframe.select("colonna1", "colonna2", "colonna3").corr()` | `cor(dataframe[, c("colonna1", "colonna2", "colonna3")])` |

### Numeri casuali

| cosa vuoi fare | Python | in R |
|---|---|---|
| fissare il seed per la replicabilità | `random.seed(1)` | `set.seed(1)` |
| estrarre un numero da una normale | `random.gauss(0, 1)` | `rnorm(1)` |
| estrarre a caso delle righe dal dataframe | `dataframe.sample(n=5, seed=1)` | `slice_sample(dataframe, n = 5)` |

## I grafici

Si parte da `ggplot(dati, aes(...))` e si aggiungono i pezzi con `+`. I nomi delle colonne vanno **tra virgolette**.

| cosa vuoi fare | Python | in R |
|---|---|---|
| istogramma | `ggplot(dataframe, aes(x="colonna")) + geom_histogram()` | `ggplot(dataframe, aes(x = colonna)) + geom_histogram()` |
| grafico a barre | `ggplot(dataframe, aes(x="gruppo")) + geom_bar()` | `ggplot(dataframe, aes(x = gruppo)) + geom_bar()` |
| boxplot per gruppo | `ggplot(dataframe, aes(x="factor(gruppo)", y="colonna")) + geom_boxplot()` | `ggplot(dataframe, aes(x = factor(gruppo), y = colonna)) + geom_boxplot()` |
| linea nel tempo | `ggplot(dataframe, aes(x="data", y="colonna")) + geom_line()` | `ggplot(dataframe, aes(x = data, y = colonna)) + geom_line()` |
| punti (due variabili) | `ggplot(dataframe, aes(x="colonna1", y="colonna2")) + geom_point()` | `ggplot(dataframe, aes(x = colonna1, y = colonna2)) + geom_point()` |
| colore in base a un gruppo | `ggplot(dataframe, aes(x="colonna1", y="colonna2", color="gruppo")) + geom_point()` | `ggplot(dataframe, aes(x = colonna1, y = colonna2, color = gruppo)) + geom_point()` |

### Pezzi da aggiungere

| cosa vuoi fare | Python | in R |
|---|---|---|
| titolo e nomi degli assi | `+ labs(title="Titolo", x="Asse x", y="Asse y")` | `+ labs(title = "Titolo", x = "Asse x", y = "Asse y")` |
| sfondo minimale | `+ theme_minimal()` | `+ theme_minimal()` |
| retta di regressione | `+ geom_smooth(method="lm")` | `+ geom_smooth(method = "lm")` |
| un grafico per gruppo | `+ facet_wrap("gruppo")` | `+ facet_wrap(~gruppo)` |

Un grafico completo, con le parentesi per andare a capo:

```python
grafico = (
    ggplot(dataframe, aes(x="colonna1", y="colonna2", color="gruppo"))
    + geom_point()
    + labs(title="Titolo", x="Asse x", y="Asse y")
    + theme_minimal()
)
grafico                      # in Colab si vede da solo
grafico.save("grafico.png")  # per salvarlo
```

In R era:

```r
ggplot(dataframe, aes(x = colonna1, y = colonna2, color = gruppo)) +
  geom_point() +
  labs(title = "Titolo", x = "Asse x", y = "Asse y") +
  theme_minimal()
```

# Dall'esercitazione 1
{:.no_toc}

## Importare un dataset: da Colab e da Kaggle

**Un file dal tuo computer.** In Colab clicca sull'icona della cartella, a sinistra, poi su *Carica* (la freccia verso l'alto) e scegli il file. Da lì si legge con il solo nome, `pl.read_csv("file.csv")`, come in [Pacchetti e file](#pacchetti-e-file).

| cosa vuoi fare | Python | in R |
|---|---|---|
| scaricare un dataset da Kaggle | `import kagglehub`<br>`cartella = kagglehub.dataset_download("utente/nome-dataset")` | — (si scarica a mano dal sito di Kaggle) |
| vedere in che cartella è finito | `cartella` | — |
| leggere un file dentro quella cartella | `pl.read_csv(cartella + "/file.csv")` | `read.csv(file.path(cartella, "file.csv"))` |
| attaccare due testi | `"testo1" + "testo2"` | `paste0("testo1", "testo2")` |

> **Attenzione.** Il nome da dare a `dataset_download` è la parte finale dell'indirizzo della pagina Kaggle: da `kaggle.com/datasets/mirichoi0218/insurance` si scrive `"mirichoi0218/insurance"`. Per i dataset pubblici non serve un account. Il file caricato a mano, invece, sparisce quando chiudi Colab: la volta dopo va ricaricato.

## Descrivere variabili qualitative e quantitative

> **Come si legge.** Il tipo è scritto sotto il nome della colonna, in `head()` e in `describe()`: `str` è testo (variabile qualitativa); `i64` sono numeri interi e `f64` numeri con la virgola (variabili quantitative); `bool` è vero/falso. Per le colonne `str`, `describe()` lascia vuote (`null`) media e deviazione standard.

| cosa vuoi fare | Python | in R |
|---|---|---|
| proporzioni per categoria (invece dei conteggi) | `dataframe["gruppo"].value_counts(normalize=True)` | `prop.table(table(dataframe$gruppo))` |
| boxplot di una sola colonna | `ggplot(dataframe, aes(y="colonna")) + geom_boxplot()` | `ggplot(dataframe, aes(y = colonna)) + geom_boxplot()` |
| boxplot per gruppo (gruppo di testo) | `ggplot(dataframe, aes(x="gruppo", y="colonna")) + geom_boxplot()` | `ggplot(dataframe, aes(x = gruppo, y = colonna)) + geom_boxplot()` |
| dare un titolo alla legenda dei colori | `+ labs(color="Titolo")` | `+ labs(color = "Titolo")` |

> **Nota.** Nel boxplot la scatola va dal primo al terzo quartile e la riga in mezzo è la mediana; i punti isolati sono i valori anomali. Se il gruppo è un numero (per esempio il numero di figli) si scrive `x="factor(gruppo)"`, come nella tabella dei [grafici](#i-grafici). La riga 50% di `describe()` può differire di poco da `median()`: vedi il riquadro sui quantili in [Statistiche descrittive](#statistiche-descrittive).

## Filtrare, creare colonne, unire tabelle

| cosa vuoi fare | Python | in R |
|---|---|---|
| tenere le righe di una categoria | `dataframe.filter(pl.col("gruppo") == "valore")` | `filter(dataframe, gruppo == "valore")` |
| le 5 righe con i valori più grandi | `dataframe.sort("colonna", descending=True).head(5)` | `head(arrange(dataframe, desc(colonna)), 5)` |
| creare una colonna vero/falso | `dataframe.with_columns(alto=pl.col("colonna") >= 30)` | `mutate(dataframe, alto = colonna >= 30)` |
| creare più colonne insieme | `dataframe.with_columns(nuova1=pl.col("colonna") / 12, nuova2=pl.col("colonna") >= 30)` | `mutate(dataframe, nuova1 = colonna / 12, nuova2 = colonna >= 30)` |
| media per due gruppi insieme | `dataframe.group_by("gruppo1", "gruppo2").agg(pl.col("colonna").mean())` | `dataframe %>% group_by(gruppo1, gruppo2) %>% summarise(mean(colonna))` |
| scrivere una tabella a mano | `pl.DataFrame({"k": [1, 2], "v": ["a", "b"]})` | `data.frame(k = c(1, 2), v = c("a", "b"))` |
| una colonna calcolata da due colonne | `dataframe.with_columns(rapporto=pl.col("colonna1") / pl.col("colonna2"))` | `mutate(dataframe, rapporto = colonna1 / colonna2)` |
| la media di ogni gruppo, accanto a ogni riga | `medie = dataframe.group_by("gruppo").agg(media=pl.col("colonna").mean())`<br>`dataframe.join(medie, on="gruppo", how="left")` | `medie <- dataframe %>% group_by(gruppo) %>% summarise(media = mean(colonna))`<br>`left_join(dataframe, medie, by = "gruppo")` |

> **Attenzione.** `filter`, `sort` e `with_columns` non cambiano la tabella: mostrano il risultato e basta. Per tenere le colonne nuove bisogna riassegnare il nome: `dataframe = dataframe.with_columns(...)`. Nei confronti il testo va tra virgolette e si usa `==`, non `=`.

**Unire due tabelle, un esempio.** Una tabellina scritta a mano aggiunge a ogni riga il nome della zona in italiano; `join` cerca lo stesso valore di `region` nelle due tabelle.

```python
zone = pl.DataFrame({
    "region": ["northeast", "northwest", "southeast", "southwest"],
    "zona": ["Nord-Est", "Nord-Ovest", "Sud-Est", "Sud-Ovest"],
})
dataframe = dataframe.join(zone, on="region", how="left")
```

In R era:

```r
zone <- data.frame(
  region = c("northeast", "northwest", "southeast", "southwest"),
  zona = c("Nord-Est", "Nord-Ovest", "Sud-Est", "Sud-Ovest")
)
dataframe <- left_join(dataframe, zone, by = "region")
```

## La regressione lineare

Il pacchetto è **statsmodels**: con `smf.ols` il modello si scrive con la formula di R, tra virgolette, prima la variabile da spiegare e poi `~` e i predittori. Negli esempi `colonna1` è la variabile da spiegare.

| cosa vuoi fare | Python | in R |
|---|---|---|
| caricare il pacchetto | `import statsmodels.formula.api as smf` | — (`lm` c'è già in R) |
| stimare una regressione semplice | `modello = smf.ols("colonna1 ~ colonna2", data=dataframe).fit()` | `modello <- lm(colonna1 ~ colonna2, data = dataframe)` |
| i coefficienti | `modello.params` | `coefficients(modello)` |
| un coefficiente (intercetta, pendenza) | `modello.params["Intercept"]`, `modello.params["colonna2"]` | `coefficients(modello)[1]`, `coefficients(modello)[2]` |
| la tabella completa | `modello.summary()` | `summary(modello)` |
| i p-value | `modello.pvalues` | `summary(modello)$coefficients[, 4]` |
| l'R² | `modello.rsquared` | `summary(modello)$r.squared` |
| previsione a mano | `a + b * 50` | `coefficients(modello)[1] + 50 * coefficients(modello)[2]` |
| previsioni per nuovi valori | `nuovi = pl.DataFrame({"colonna2": [5, 10, 15]})`<br>`modello.predict(nuovi)` | `predict(modello, newdata = data.frame(colonna2 = c(5, 10, 15)))` |
| previsioni con gli intervalli | `modello.get_prediction({"colonna2": [5, 10, 15]}).summary_frame(alpha=0.05)` | `predict(modello, newdata = data.frame(colonna2 = c(5, 10, 15)), interval = "confidence")` |
| regressione multipla | `smf.ols("colonna1 ~ colonna2 + colonna3", data=dataframe).fit()` | `lm(colonna1 ~ colonna2 + colonna3, data = dataframe)` |
| predittore qualitativo: una colonna 0/1 | `dataframe = dataframe.with_columns(valore=(pl.col("gruppo") == "valore").cast(pl.Int8))`<br>`smf.ols("colonna1 ~ valore", data=dataframe).fit()` | `dataframe$valore <- as.integer(dataframe$gruppo == "valore")`<br>`lm(colonna1 ~ valore, data = dataframe)` |
| la retta sopra i punti | `ggplot(dataframe, aes(x="colonna2", y="colonna1")) + geom_point() + geom_smooth(method="lm")` | `ggplot(dataframe, aes(x = colonna2, y = colonna1)) + geom_point() + geom_smooth(method = "lm")` |
| una retta per ogni gruppo | `ggplot(dataframe, aes(x="colonna2", y="colonna1", color="gruppo")) + geom_point() + geom_smooth(method="lm")` | `ggplot(dataframe, aes(x = colonna2, y = colonna1, color = gruppo)) + geom_point() + geom_smooth(method = "lm")` |

### Leggere il risultato

| cosa | dove, nel summary | cosa vuol dire |
|---|---|---|
| intercetta (α) | riga `Intercept`, colonna `coef` | il valore previsto di y quando x vale 0 |
| pendenza (β) | riga della x, colonna `coef` | di quanto cambia y, in media, se x aumenta di 1 |
| p-value | colonna `P>\|t\|` | sotto 0.05 il coefficiente è significativamente diverso da zero: la x è significativa |
| R² | `R-squared`, in alto a destra | la parte della variabilità della y spiegata dal modello, da 0 a 1 |
| nella multipla | ogni riga della tabella | l'effetto di quella x **a parità delle altre** |

> **Come si legge.** In `summary()`: la colonna `coef` contiene i coefficienti, `P>|t|` i p-value, `R-squared` è in alto a destra. Per un predittore qualitativo si crea una colonna 0/1: vale 1 nelle righe della categoria `valore`, 0 nelle altre. Con più categorie si fa una colonna 0/1 per ognuna tranne una, che diventa la categoria di riferimento (per esempio `canale`: `negozio` e `sito`, e `App` è il riferimento). Il coefficiente di ogni colonna è quanto quella categoria si discosta, in media, dalla categoria di riferimento.

> **Attenzione.** In `pl.DataFrame` delle previsioni la colonna deve chiamarsi esattamente come nel modello. Un coefficiente molto piccolo (es. 0.0002) non vuol dire per forza un effetto piccolo: dipende dall'unità di misura del predittore (un dollaro in più, non mille).

## Le variabili dummy

Una colonna di testo (per esempio `gruppo`, con le categorie `A`, `B`, `C`) si scrive **direttamente nella formula**: le variabili dummy le crea `statsmodels`. Negli esempi `colonna1` è la variabile da spiegare.

| cosa vuoi fare | Python | in R |
|---|---|---|
| un predittore qualitativo | `modello = smf.ols("colonna1 ~ gruppo", data=dataframe).fit()` | `modello <- lm(colonna1 ~ gruppo, data = dataframe)` |
| un predittore qualitativo e uno numerico | `smf.ols("colonna1 ~ gruppo + colonna2", data=dataframe).fit()` | `lm(colonna1 ~ gruppo + colonna2, data = dataframe)` |
| previsioni con un predittore qualitativo | `modello.predict({"gruppo": ["A", "B"], "colonna2": [10, 10]})` | `predict(modello, newdata = data.frame(gruppo = c("A", "B"), colonna2 = c(10, 10)))` |

> **Come si legge.** Nel summary ogni dummy ha una riga con il nome della colonna e la categoria: `gruppo[T.B]` vale 1 quando `gruppo` è `B`, 0 altrimenti. Con **k categorie** ci sono **k−1 dummy**: la categoria che manca è la **categoria di riferimento**, la prima in ordine alfabetico (qui `A`). L'intercetta è la media della categoria di riferimento; il coefficiente di `gruppo[T.B]` è quanto `B` si discosta, in media, da `A`. Con anche una x numerica, i coefficienti si leggono **a parità** dell'altra x: le rette dei gruppi sono parallele.

> **Attenzione.** In `predict`, per la colonna di testo si scrivono le categorie **come nei dati**, tra virgolette (`"A"`, `"B"`), e si dà un valore a **ogni** x del modello. Dall'esercitazione 2 non serve più creare a mano la colonna 0/1 con `with_columns` (la riga "predittore qualitativo" in *La regressione lineare*): il risultato è lo stesso.

## Grafici per gruppo e colori

| cosa vuoi fare | Python | in R |
|---|---|---|
| il grafico di una sola categoria | `ggplot(dataframe.filter(pl.col("gruppo") == "A"), aes(x="colonna2", y="colonna1")) + geom_point()` | `ggplot(filter(dataframe, gruppo == "A"), aes(x = colonna2, y = colonna1)) + geom_point()` |
| tutti i punti di un colore fisso | `+ geom_point(color="red")` | `+ geom_point(color = "red")` |
| un colore per ogni categoria | `ggplot(dataframe, aes(x="colonna2", y="colonna1", color="gruppo")) + geom_point()` | `ggplot(dataframe, aes(x = colonna2, y = colonna1, color = gruppo)) + geom_point()` |
| scegliere i colori delle categorie | `+ scale_color_manual(values={"A": "red", "B": "blue"})` | `+ scale_color_manual(values = c(A = "red", B = "blue"))` |

> **Attenzione.** **Dentro** `aes` si scrivono le **colonne** (`color="gruppo"`: il colore cambia con la categoria); **fuori**, dentro `geom_point`, le scelte fisse (`color="red"`: tutti i punti rossi). Il nome del colore va tra virgolette.

> **Nota.** Con `color="gruppo"` i colori li sceglie `plotnine`, in ordine alfabetico delle categorie: con due categorie `#F8766D` (rosso) e `#00BFC4` (azzurro); con tre `#F8766D`, `#00BA38` (verde) e `#619CFF` (blu). Usando gli stessi codici in `geom_point(color=...)`, i grafici di una sola categoria hanno lo stesso colore del grafico con tutte.

## Un'anteprima: la regressione logistica

Quando la y è **sì o no**, scritta come colonna **0/1**, al posto di `ols` si usa `logit`. Il resto del codice è lo stesso.

| cosa vuoi fare | Python | in R |
|---|---|---|
| stimare una regressione logistica | `modello = smf.logit("y ~ colonna2", data=dataframe).fit()` | `modello <- glm(y ~ colonna2, data = dataframe, family = binomial)` |
| la tabella completa | `modello.summary()` | `summary(modello)` |
| la probabilità che y = 1 | `modello.predict({"colonna2": [10, 20]})` | `predict(modello, newdata = data.frame(colonna2 = c(10, 20)), type = "response")` |

> **Attenzione.** La y della logistica deve essere **già** una colonna 0/1: `statsmodels` crea le dummy solo per le x. `predict` qui non dà un numero come nella lineare ma una **probabilità**, tra 0 e 1.

## La regressione logistica

La y è una colonna **0/1**; negli esempi si chiama `y`, e `colonna2` è la x. Il modello si stima con `smf.logit`, come nell'anteprima.

| cosa vuoi fare | Python | in R |
|---|---|---|
| la probabilità di ogni riga, in una colonna | `dataframe = dataframe.with_columns(prob=modello.predict())` | `dataframe$prob <- predict(modello, type = "response")` |
| la curva sopra i punti | `ggplot(dataframe, aes(x="colonna2", y="y")) + geom_point() + geom_line(aes(y="prob"))` | `ggplot(dataframe, aes(x = colonna2, y = y)) + geom_point() + geom_line(aes(y = prob))` |
| i log-odds per nuovi valori | `modello.predict({"colonna2": [10, 20]}, which="linear")` | `predict(modello, newdata = data.frame(colonna2 = c(10, 20)), type = "link")` |
| gli odds per nuovi valori | `math.e ** modello.predict({"colonna2": [10, 20]}, which="linear")` | `exp(predict(modello, newdata = data.frame(colonna2 = c(10, 20)), type = "link"))` |
| l'odds ratio (x che sale di 1) | `math.e ** modello.params` | `exp(coefficients(modello))` |
| l'odds ratio per x che sale di Δx (qui 100) | `math.e ** (100 * modello.params["colonna2"])` | `exp(100 * coefficients(modello)["colonna2"])` |

> **Come si legge.** **Il summary.** I coefficienti (`coef`) sono **log-odds**: si legge solo il **segno**. Positivo: se la x sale, è più probabile il sì; negativo: è meno probabile. Il p-value è nella colonna `P>|z|` (si legge come `P>|t|`: sotto 0,05 la x è significativa); al posto dell'R² c'è `Pseudo R-squ.`, da 0 a 1.
>
> **Un caso preciso: e elevato alla retta.** I log-odds di un caso sono la retta, β₀ + β₁x (`which="linear"`); e^(β₀ + β₁x) sono i suoi **odds**; odds/(1 + odds) è la sua **probabilità** (`predict` da solo fa tutti e tre i passi). All'indietro: dalla probabilità p agli odds con p/(1 − p), dagli odds ai log-odds con il logaritmo. e^β₀ sono gli odds con x = 0: hanno senso solo se x = 0 esiste.
>
> **L'odds ratio: e elevato solo al coefficiente.** e^(β₁·Δx) è la **variazione percentuale degli odds** del sì quando la x sale di Δx: gli odds si **moltiplicano** per quel numero (non si somma, come nella lineare). Per la percentuale: (odds ratio − 1) × 100. Per esempio 1,0055 vuol dire +0,55% per ogni unità di x; 1,73 vuol dire +73%. Sopra 1 gli odds salgono, sotto 1 scendono (0,52: circa la metà).
>
> **Con una x di testo** (le dummy, come nella lineare): l'intercetta è la categoria di riferimento; il segno di `gruppo[T.B]` dice se, **a parità delle altre x**, per `B` il sì è più o meno probabile.

> **Attenzione.** L'odds ratio cambia gli **odds**, non la probabilità: odds ratio 1,73 vuol dire odds +73%, non probabilità +73%. Se la colonna di prima non c'è più (Colab riavviato), `prob` va ricreata prima dei grafici e della matrice di confusione.

## Scegliere il modello: AIC e R² aggiustato

| cosa vuoi fare | Python | in R |
|---|---|---|
| il summary con anche l'AIC (logistica) | `modello.summary2()` | `summary(modello)` (l'AIC c'è già) |
| solo l'AIC | `modello.aic` | `AIC(modello)` |
| l'AIC di più modelli, insieme | `modello1.aic, modello2.aic` | `AIC(modello1, modello2)` |
| solo l'R² aggiustato (lineare) | `modello.rsquared_adj` | `summary(modello)$adj.r.squared` |

> **Come si legge.** Con una x in più R² e Pseudo R² **non scendono mai**: per scegliere serve una misura che penalizza le x in più. Nella logistica si sceglie il modello con l'**AIC più basso**; nella lineare quello con l'**R² aggiustato più alto** (`Adj. R-squared` nel summary). Si confrontano solo modelli stimati sugli stessi dati.

## Quanto indovina il modello

La **soglia** trasforma la probabilità in una previsione 0/1: `dataframe["prob"] > 0.5` vale vero (previsto 1) sopra 0,5, falso (previsto 0) sotto.

| cosa vuoi fare | Python | in R |
|---|---|---|
| caricare i comandi | `from sklearn.metrics import confusion_matrix, classification_report` | — (`table` c'è già; `confusionMatrix` è nel pacchetto `caret`) |
| la matrice di confusione | `confusion_matrix(dataframe["y"], dataframe["prob"] > 0.5)` | `table(dataframe$y, dataframe$prob > 0.5)` |
| con un'altra soglia | `confusion_matrix(dataframe["y"], dataframe["prob"] > 0.2)` | `table(dataframe$y, dataframe$prob > 0.2)` |
| accuratezza, sensitività, specificità | `print(classification_report(dataframe["y"], dataframe["prob"] > 0.5, target_names=["no (0)", "sì (1)"], digits=3))` | `caret::confusionMatrix(factor(as.integer(dataframe$prob > 0.5)), factor(dataframe$y), positive = "1")` |

> **Come si legge.** In `confusion_matrix` le **righe** sono il reale (0, 1) e le **colonne** il previsto (0, 1): in alto a sinistra i veri negativi, in alto a destra i falsi positivi, in basso a sinistra i falsi negativi, in basso a destra i veri positivi. Nel report: `accuracy` è l'**accuratezza**; il `recall` della riga 1 è la **sensitività**, quello della riga 0 la **specificità**. `target_names` dà i nomi alle righe 0 e 1, `digits=3` i decimali; `print` lo mostra in colonna.

> **Attenzione.** Si scrive **prima il reale, poi il previsto**: invertendoli si scambiano righe e colonne. Quando il sì è raro l'accuratezza è alta comunque: guardare anche la sensitività.

## L'albero di regressione

La y è un **numero**: negli esempi è `colonna`, e `colonna1`, `colonna2`, `colonna3` sono le x. A differenza di `smf.ols`, `sklearn` non usa la formula: vuole la **colonna della y** e la **tabella delle x**, separate.

| cosa vuoi fare | Python | in R |
|---|---|---|
| caricare i comandi | `from sklearn.tree import DecisionTreeRegressor, DecisionTreeClassifier, plot_tree`<br>`import matplotlib.pyplot as plt` | `library(tree)` |
| la y e la tabella delle x | `y = dataframe["colonna"]`<br>`X = dataframe.select("colonna1")` | — (si scrivono nella formula) |
| stimare l'albero, con profondità al massimo 2 | `albero = DecisionTreeRegressor(max_depth=2, random_state=1).fit(X, y)` | `albero <- tree(colonna ~ colonna1, data = dataframe)` |
| disegnare l'albero | `plot_tree(albero, feature_names=X.columns, impurity=False)`<br>`plt.show()` | `plot(albero); text(albero)` |
| prevedere per nuovi valori | `albero.predict(pl.DataFrame({"colonna1": [10, 20]}))` | `predict(albero, newdata = data.frame(colonna1 = c(10, 20)))` |
| con più x | `X = dataframe.select("colonna1", "colonna2", "colonna3")`, poi di nuovo `fit` | `tree(colonna ~ colonna1 + colonna2 + colonna3, data = dataframe)` |

> **Come si legge.** **Il disegno** si legge dall'alto. Ogni riquadro è una **domanda** sulle x con una soglia (`colonna1 <= 43.4`): `True` a sinistra (sì), `False` a destra (no). `samples` dice quante righe arrivano lì, `value` la loro **media** della y. Le **foglie**, in fondo, sono le previsioni: `predict` scende fino alla foglia e dà la sua media.
>
> `max_depth=2`: al massimo 2 domande lungo un percorso, quindi al massimo 4 foglie. `random_state=1`: tutti ottengono lo stesso albero. Con più x, a ogni domanda l'albero sceglie da solo la x che divide meglio, e **non tutte le x compaiono sempre** (Cigarette con tre x e `max_depth=2`: solo le tasse). Se due x dividono le righe **allo stesso modo** è un pareggio: l'albero ne sceglie una a caso, e con `random_state=1` esce la stessa per tutti.

> **Attenzione.** Le x vanno in una **tabella**, anche quando è una sola: `dataframe.select("colonna1")`, non `dataframe["colonna1"]`. In `predict` i nuovi valori hanno gli **stessi nomi** delle colonne usate per stimare. Senza `plt.show()`, fuori da Colab il disegno può non comparire.

## Albero o retta: l'MSE

L'**errore quadratico medio** (**MSE**, *Mean Squared Error*) è la media dei quadrati delle differenze tra i valori **reali** e i valori **previsti** dal modello. `lineare` è la retta con le stesse x, stimata con `smf.ols`.

| cosa vuoi fare | Python | in R |
|---|---|---|
| l'MSE dell'albero | `((y - albero.predict(X)) ** 2).mean()` | `mean((dataframe$colonna - predict(albero))^2)` |
| l'MSE della retta | `((y - lineare.predict()) ** 2).mean()` | `mean((dataframe$colonna - predict(lineare))^2)` |

> **Come si legge.** `y - previsti` è l'errore di ogni riga, `** 2` lo eleva al quadrato, `.mean()` fa la media. Più è **basso**, meglio prevede: si sceglie il modello con l'MSE più basso. La radice dell'MSE dice di quanto si sbaglia in media, nell'unità della y (radice di 303: circa 17 pacchetti). L'albero non ha coefficienti: non si confronta con il summary.

## Training e test: contro l'overfitting

Un albero troppo profondo impara a memoria le righe che ha visto (**overfitting**): sui dati visti sbaglia pochissimo, sui dati nuovi tanto. I dati nuovi si **simulano**: il 20% delle righe resta da parte (il **test**), l'albero si stima sul resto (il **training**).

| cosa vuoi fare | Python | in R |
|---|---|---|
| caricare il comando | `from sklearn.model_selection import train_test_split` | — |
| dividere le righe: 80% training, 20% test | `X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=1)` | `set.seed(1); righe <- sample(nrow(dataframe), 0.8 * nrow(dataframe)); train <- dataframe[righe, ]; test <- dataframe[-righe, ]` |
| con la y sì/no: la stessa quota di sì nei due pezzi (facoltativo, visto a lezione con Default) | `train_test_split(X, y, test_size=0.2, random_state=1, stratify=y)` | `caret::createDataPartition(dataframe$y, p = 0.8)` |
| l'albero senza limite di profondità, sul training | `profondo = DecisionTreeRegressor(max_depth=None, random_state=1).fit(X_train, y_train)` | `profondo <- tree(colonna ~ colonna1, data = train)` |
| l'MSE sul training e sul test | `((y_train - profondo.predict(X_train)) ** 2).mean(), ((y_test - profondo.predict(X_test)) ** 2).mean()` | `mean((test$colonna - predict(profondo, newdata = test))^2)` |
| potare l'albero: limitare la profondità | `potato = DecisionTreeRegressor(max_depth=5, random_state=1).fit(X_train, y_train)` | `prune.tree(profondo, best = 5)` (`best` è il numero di foglie, non la profondità) |

> **Come si legge.** **Overfitting**: MSE basso sul training e alto sul test. Ha studiato i dati, non il fenomeno. Per scegliere la profondità si provano più alberi e si tiene quello con l'**MSE del test più basso**; se due sono vicini, il più semplice. `test_size=0.2`: il 20% va nel test; `random_state=1`: la divisione è a caso, ma la stessa per tutti.

> **Attenzione.** L'albero da confrontare va stimato sul **training** (`.fit(X_train, y_train)`): se è stimato su tutte le righe, il test l'ha già visto e il suo MSE sembra basso anche quando non lo è.

> **Attenzione.** `random_state=1` fissa la parte casuale: quali righe vanno nel test e, a pari merito, quale domanda sceglie l'albero. Il numero non conta, conta usare sempre lo stesso. Se i numeri non tornano con quelli visti insieme: `random_state=1` sia in `train_test_split` sia in ogni albero; i dati letti dal sito così come sono; le celle eseguite **nell'ordine** (su Colab: Runtime → Esegui tutto). Con `stratify=y` o senza, i numeri cambiano un po', la conclusione no.

## L'albero di classificazione

La y è **sì o no**, una colonna **0/1**: negli esempi si chiama `y`, come nella logistica. Cambiano solo `Classifier` al posto di `Regressor` e i nomi delle classi nel disegno.

| cosa vuoi fare | Python | in R |
|---|---|---|
| stimare l'albero | `y = dataframe["y"]`<br>`X = dataframe.select("colonna1", "colonna2")`<br>`classif = DecisionTreeClassifier(max_depth=2, random_state=1).fit(X, y)` | `classif <- tree(factor(y) ~ colonna1 + colonna2, data = dataframe)` |
| disegnarlo, con i nomi delle classi (prima 0, poi 1) | `plot_tree(classif, feature_names=X.columns, class_names=["no", "sì"], impurity=False)`<br>`plt.show()` | `plot(classif); text(classif)` |
| la classe prevista, 0 o 1 | `classif.predict(X)` | `predict(classif, type = "class")` |
| la matrice di confusione | `confusion_matrix(y, classif.predict(X))` | `table(dataframe$y, predict(classif, type = "class"))` |
| accuratezza, sensitività, specificità | `print(classification_report(dataframe["y"], classif.predict(dataframe[["colonna1", "colonna2"]]), digits=3))` | `caret::confusionMatrix(predict(classif, type = "class"), factor(dataframe$y), positive = "1")` |
| l'accuratezza sul test | `print(classification_report(y_test, classif.predict(X_test), digits=3))` | `caret::confusionMatrix(predict(classif, newdata = test, type = "class"), factor(test$y))` |

> **Come si legge.** Nel disegno `value` sono i **conteggi** [quanti 0, quanti 1] del nodo; `class` è la classe **più comune**, cioè la previsione. `predict` dà già la classe, 0 o 1: non serve la soglia 0,5 della logistica. Matrice di confusione e report si leggono come in *Quanto indovina il modello*. Albero o logistica: si confrontano accuratezza, sensitività e specificità dei due report; più alte sono, meglio prevede.
