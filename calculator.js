// Две переменные с числами
// let num1 = 105;
// let num2 = 202;

// const { resolve } = require("path");
// // Арифметические операции
// console.log("Сложение:", num1 + num2);
// console.log("Вычитание:", num1 - num2);
// console.log("Умножение:", num1 * num2);
// console.log("Деление:", num1 / num2);
// console.log("Остаток от деления:", num1 % num2);
// console.log("Степень:", num1 ** num2);


// // сложная версия калькулятора 

const redline = require("readline");

const rl = redline.createInterface({

    input: process.stdin, //читка из клавиатуры 
    output: process.stdout // пишем в консоль 

})

function ask(questions) {
    return new Promise ((resolve) => rl.question(questions, (answer) => resolve (answer.trim())));
}

function toNumberOrNaN(value) {
    const n = Number(value);
    return Number.isNaN(n) ? NaN : n;
}

async function main() {
    console.log("Мини калькулятор")

    const aRaw = await ask("Первое число ")
    const bRaw = await ask("Второе число ")
    const op = (await ask("Методы (+ - * / % **): ")).trim();

    const a = toNumberOrNaN(aRaw);
    const b = toNumberOrNaN(bRaw);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        console.log("Ошибка! введите только число");
        rl.close();
        return
    }

    let result;

    switch (op) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/":
            if (b === 0) {
                console.log("делить на ноль нельзя додик!");
                rl.close();
                return;
            }
        result = a / b;
        break;
    case "%": result = a % b; break;
    case "**": result = a ** b; break;
    default:
        console.log("неизвесная операцияю Используй: + - * / % **");
        rl.close();
        return;

    }

    console.log(`\n${a} ${op} ${b} = ${result}`);
    rl.close();
}

main();