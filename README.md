# 🚪 Monty Hall Problem Simulation

_(Monty Hall Problemi Simülasyonu)_

---

## 🇬🇧 English

### Description

This project simulates the **Monty Hall (Three Doors)** problem and reports the **empirical winning probability** under two strategies:

- **"switch"**: always switch after the host opens a goat door
- **"stay"**: always keep the initial choice

**Theoretical probabilities**

- `switch` → ~66.67%
- `stay` → ~33.33%

---

### Installation Guide

1. Make sure **Node.js** is installed (v16+ recommended).  
   Download: https://nodejs.org/
2. Clone or download this repository:
   ```bash
   git clone https://github.com/Tarikkkoc/monty-hall-sim.git
   cd monty-hall-sim/src
   ```
3. Run the simulation:
   ```bash
   node app.js
   ```

---

### Usage

Function:

```js
montyHall(range, strategy);
```

- `range`: number of simulation trials (e.g., `10000`)
- `strategy`: either `"switch"` or `"stay"`

Examples:

```js
montyHall(10000, "switch"); // ≈ 66.6% winning probability
montyHall(10000, "stay"); // ≈ 33.3% winning probability
```

---

### Sample Output

```
Trials: 10000
Strategy: switch
winCount: 6672
loseCount: 3328
Winning Probability: 66.72%

Trials: 10000
Strategy: stay
winCount: 3344
loseCount: 6656
Winning Probability: 33.44%
```

---

## 🇹🇷 Türkçe

### Açıklama

Bu proje **Monty Hall (3 Kapı)** problemini simüle eder ve iki strateji için **ampirik kazanma olasılığını** raporlar:

- **"switch"**: sunucu keçi kapısını açtıktan sonra **her zaman değiştir**
- **"stay"**: **ilk seçimi koru**

**Teorik olasılıklar**

- `switch` → ~%66.67
- `stay` → ~%33.33

---

### Kurulum Rehberi

1. **Node.js** kurulu olmalı (v16+ önerilir).  
   İndir: https://nodejs.org/
2. Bu repoyu klonla veya indir:
   ```bash
   git clone https://github.com/Tarikkkoc/monty-hall-sim.git
   cd monty-hall-sim/src
   ```
3. Simülasyonu çalıştır:
   ```bash
   node app.js
   ```

---

### Kullanım

Fonksiyon:

```js
montyHall(range, strategy);
```

- `range`: simülasyon tekrar sayısı (ör: `10000`)
- `strategy`: `"switch"` veya `"stay"`

Örnekler:

```js
montyHall(10000, "switch"); // ≈ %66.6 kazanma olasılığı
montyHall(10000, "stay"); // ≈ %33.3 kazanma olasılığı
```

---

### Örnek Çıktı

```
Trials: 10000
Strategy: switch
winCount: 6672
loseCount: 3328
Winning Probability: 66.72%

Trials: 10000
Strategy: stay
winCount: 3344
loseCount: 6656
Winning Probability: 33.44%
```

---

## 📜 License

This project was created to experiment with the algorithm.  
Feel free to use and modify.
