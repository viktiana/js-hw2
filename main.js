//1. Запитай ім'я користувача через prompt() та виведи його через console.log(). 
let userName = prompt("Write your name:");
console.log(userName);

//2. Запитай вік користувача та виведи, скільки йому буде через 10 років. 
let age = Number (prompt("How old are you?"));
console.log(age + 10)

//3. Запитай два числа та виведи їхню суму.
let num1 = (prompt("Enter first number:"));
let num2 = (prompt("Enter second number:"));
console.log(num1 + num2);

//4. Запитай два числа та виведи їхню різницю, добуток і частку.
let a = (prompt("Enter first number:"));
let b = (prompt("Enter second number:"));
console.log(a - b);
console.log(a * b);
console.log( a / b);

//5. Запитай число та перевір, чи воно парне за допомогою %.
let number = Number(prompt("Enter any number:"));
console.log(number % 2 === 0);

//6. Створи змінну balance = 1000. Додай до балансу 500 та виведи результат. 
let balance = 1000;
balance = balance + 500;
console.log(balance);

//7. Запитай ціну товару та кількість. Порахуй загальну вартість. 
let price = Number(prompt("Enter any number"));
let quantity = (("Enter quantity of goods:"));
console.log(price * quantity);

//8. Запитай число та виведи його квадрат. 
let number2 = Number(prompt("Enter any number"));
console.log(number2 ** 2);

//9. Запитай у користувача, чи хоче він продовжити гру через confirm(). 
let answer = confirm("Do you want to continue the game?");
console.log(answer);

//10. Виведи своє ім'я через console.log(). 
console.log("Tania");

//11. Створи змінну counter зі значенням 0.
let counter = 0;

//12. Запитай ім'я користувача через prompt() і привітайся з ним 
let name2 = prompt("What's your name?");
console.log("Hello," + name2 + "!");

//13. Виведи результат 10 + 5 * 2.
console.log(10 + 5 * 2);

//14. Виведи тип даних числа 25. 
console.log(typeof 25);

//15 Виведи тип даних слова "Hello".
console.log(typeof "Hello");
