// Функция возвращает промис
function makeCoffee() {
  return new Promise((resolve, reject) => {
    console.log("☕ Заказ принят. Готовим кофе...");

    setTimeout(() => {
      let success = Math.random() > 0.3; // x% шанс успеха

      if (success) {
        resolve("✅ Ваш кофе готов!");
      } else {
        reject("❌ Кофемашина сломалась...");
      }
    }, 1000); // ждём 1 секундy
  });
}

// then / catch
makeCoffee()
  .then((result) => console.log(result))
  .catch((error) => console.log(error))
  .finally(() => console.log("🎉 Спасибо за заказ!"));


