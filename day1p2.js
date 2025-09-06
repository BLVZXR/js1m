// 🔹 Арифметические операторы

let a = 10;
let b = 3;

console.log("Сложение:", a + b);     // 13
console.log("Вычитание:", a - b);    // 7
console.log("Умножение:", a * b);    // 30
console.log("Деление:", a / b);      // 3.333...
console.log("Остаток:", a % b);      // 1 (остаток от деления)
console.log("Степень:", a ** b);     // 1000 (10 в 3 степени)

let message = 'Privet';

message += ', drug! ';
message += 'kak dela?';

console.log(message);

// 🔹 Операторы сравнения

let x = 5;
let y = 10;

console.log(x > y);   // false
console.log(x < y);   // true
console.log(x == "5"); // true (сравнивает только значение)
console.log(x === "5"); // false (сравнивает и тип)
console.log(x !== y); // true

// 🔹 Логические операторы

let isStudent = true;
let isAdult = false;

console.log(isStudent && isAdult); // false (и)
console.log(isStudent || isAdult); // true  (или)
console.log(!isStudent);           // false (не)
