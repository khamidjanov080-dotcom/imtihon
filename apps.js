/*function namuna(n) {
  return (n * (n + 1)) / 2;
}

console.log(namuna(3));
console.log(namuna(10));
console.log(namuna(7));*/

/*function namuna(son, oraliq) {
  return son >= oraliq.min && son <= oraliq.max;
}

console.log(namuna(4, { min: 0, max: 5 }));
console.log(namuna(4, { min: 4, max: 5 }));
console.log(namuna(4, { min: 6, max: 10 }));*/

/*function Namuna(n) {
    const kvadrat = n * n;
    return String(kvadrat).endsWith(String(n));
}

console.log(Namuna(1));
console.log(Namuna(3));
console.log(Namuna(6));
console.log(Namuna(95));
console.log(Namuna(25));*/

/*function Namuna(arr) {
    return arr.map((qiymat, index) => qiymat + index);
}

console.log(Namuna([0, 0, 0, 0, 0]));
console.log(Namuna([1, 2, 3, 4, 5]));
console.log(Namuna([5, 4, 3, 2, 1]));*/

/*function Namuna(ichimliklar) {
  const shakarsiz = ["cola", "fanta"];
  return ichimliklar.filter(
    (ichimlik) => !shakarsiz.includes(ichimlik.toLowerCase()),
  );
}

console.log(Namuna(["fanta", "cola", "water"]));
console.log(Namuna(["fanta", "cola"]));
console.log(Namuna(["lemonade", "beer", "water"]));*/

/*function Namuna(n) {
  return String(Math.abs(n)).length;
}

console.log(Namuna(123));
console.log(Namuna(56));
console.log(Namuna(7154));
console.log(Namuna(61217311514));
console.log(Namuna(0));*/

/*function Namuna(n) {
  const natija = String(n)
    .split("")
    .sort((a, b) => b.localeCompare(a))
    .join("");

  return Number(natija);
}

console.log(Namuna(123));
console.log(Namuna("001"));
console.log(Namuna(999));*/

/*function Namuna(min, max) {
  const start = Math.ceil(min);
  const end = Math.floor(max);
  return Math.floor(Math.random() * (end - start + 1)) + start;
}

console.log(Namuna(5, 9));*/

function Namuna(n) {
  const raqamlar = String(n).split("");
  const daraja = raqamlar.length;

  const yigindi = raqamlar.reduce(
    (sum, r) => sum + Math.pow(Number(r), daraja),
    0,
  );

  return yigindi === n;
}

console.log(Namuna(153));
console.log(Namuna(370));
console.log(Namuna(1652));
