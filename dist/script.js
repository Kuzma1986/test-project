"use strict";
// console.log("Привет");
// console.log("123+123");
// console.log(123+"123");
// // underfined, nul
Object.defineProperty(exports, "__esModule", { value: true });
// // let username = "Adil"
// // console.log(username)
// let email = "Adik@gmail.com"
// let password1 = "pas12345"
// const hasReferralCode = true
// // let age = 39
// // console.log(email, password, hasReferralCode, age);
// // пример типизации переменных в TypeScript
// let num1:number = 20;
// let text:string = "Hello World!"
// let isActive:boolean = true
// // работа с текстом
// let username = "Adik"
// let surname = "Mazhen"
// // конкенетенация (склейвание)
// console.log(username + " "+ surname)
// // форматирование строки (template strings)
// console.log('Пользователь ${username} ${surname} вошел в систему');
// console.log("Пользователь" + username + " " + surname + "вошел в систему.");
// let age = 21;
// if (age >= 21) {
//     console.log("все разрешено");
// }
// else {
//     console.log("По вашему возрасту ничего нет")
// }
// // создание условия
// if (age >=21) {
//     console.log("Все разрешено");
// }
// // вспомогательное условие (можно использовать сколлько угодно раз)
// else if (age >=18) {
//     console.log("Можно голосовать");
// }
// // вариант иначе (если ни одно не сработало)
// else {
//     console.log("По вашему возрасту ничего нет");
// }
// const password = "mypassword123";
// // логические операторы: И (&&), ИЛИ (||), НЕ (|)
// // TEXT.length - длина строки (кол-во символов)
// // TEXT.includes("подстрока") - проверяет наличие подстроки в строке, возвращает в true или false
// if(password.length > 7 && (password.includes("123") || password.includes("!!!")))  {
// console.log("надежный пароль");
// }
// else {
//     console.log("Слишком легкий пароль");
// }
// let age1: number = 45;
// let stage2: number = 15;
// let effect1 = stage2 / age1
//  if (effect1 >=4) {
//     console.log(" сотрудник эффективен")
//  }
//  else if (effect1 >=3) {
//     console.log("сотрудник должен улучшить результаты")
//  }
//  else [
//     console.log("сотруднику необходимо пройти переквалификация")
//  ]
//  function sayHello(lang: string = "ru") {
//     if(lang === "en") {
//         console.log("hello World");
//     }
//     else if(lang === "ru") {
//         console.log("Привет мир!");
//     }
//  }
// sayHello("en");
// sayHello();
// function getPizzaPrice(size:string) {
//     if (size == "small") {
//         return 500;
//     }
//     else if(size == "medium") {
//         return 1000;
//     }
//     else {
//         return 1500;
//     }
// }
// function getExtraCheese(isCheese:boolean) {
// return isCheese ? 200 : 0;
// }
// function getDeliveryFee(deliveryType:string) {
// return deliveryType == "courier" ? 300 : 0;
// }
// function getOrderInfo(size:string, isCheese:boolean, deliveryType:string) {
// const sum = getPizzaPrice(size) + getExtraCheese(isCheese) + getDeliveryFee(deliveryType)
// console.log(`Сумма заказа: ${sum} тенге`);
// }
// getOrderInfo("medium", true, "courier");
// getOrderInfo("small", true, "self");
// enum Operator {
//     BEELINE = "beeline",
//     TELE2 = "tele2",
//     KCELL = "kcell",
//     ACTIV = "activ"
//  }
//  console.log(Operator.BEELINE);
//  console.log(Operator.TELE2);
//  console.log(Operator.KCELL);
//  console.log(Operator.ACTIV);
//  function getOrderMessage(status: Operator) {
//     switch (status) {
//         case Operator.BEELINE:
//             return 1500;
//         case Operator.TELE2:
//             return 1300;
//         case Operator.KCELL:
//             return 1200;
//         case Operator.ACTIV:
//             return 0;
//     }
//  }
//  const currentStatus: Operator = Operator.KCELL;
//  console.log(getOrderMessage(currentStatus));
// const Monkey = 20;
// const Tiger = 150;
// const Camel = 250;
// function getFeedPerYear(animalWeight:number) {
//         return animalWeight/100 * 4 * 365;
// }
// console.log(`Монки: ${getFeedPerYear(Monkey)} кг в год`);
// console.log(`Тигр: ${getFeedPerYear(Tiger)} кг в год`);
// console.log(`Верблюд: ${getFeedPerYear(Camel)} кг в год`);
// type TUser = {
//     name: string
//     age: number
//     email: string
//     cart?: string
// } 
// const user1: TUser = {
//     name: "Adik",
//     age: 39,
//     email: ""
// }
// user1.cart = "book"
// console.log(user1)
// // копирование объекта
// const user2 = {...user1}
// user2.email = "Adik@.com"
// console.log(user1, user2)
// const names = ["Alice", "Bob", "Charlie"]
// console.log(names[0])
// // массив чисел
// const numbers = [1, 3, 21, 321, 5, 6, 43, 52, 334,321]
// // перебор массива
// for (let i = 0; i < numbers.length; i++) {
//     console.log(numbers[i])
// }
// type TPacket = "in city" | "country" | "travel"
// type TVacationDays = 7 | 14
// type TEmployer = {
//     name: string,
//     date: Date,
//     vacationDays: TVacationDays,
//     isFamily: boolean,
//     packet: TPacket
// }
// const employees: TEmployer[] = [
//     {
//     name: "Adik",
//     date: new Date('2020-01-15'),
//     vacationDays: 7,
//     isFamily: true,
//     packet: "in city"
//     },
//     {
//     name: "Alex",
//     date: new Date('2024-02-15'),
//     vacationDays: 14,
//     isFamily: false,
//     packet: "country"
//     },
// ];
// const getPacketName = (packet:TPacket) => {
//     switch (packet) {
//         case "in city":
//             return "в городе";
//         case "country":
//             return "по стране";
//         case "travel":
//             return "за границу";
//     }
// }
// const getInfoEmployer = (employer: TEmployer) => {
//     const familyText = employer.isFamily ? "с семьей" : "без семьи";
//     return `Сотрудник ${employer.name} берет отпуск ${familyText}
//     на ${employer.vacationDays} дней, пакет: ${getPacketName(employer.packet)}
//     ${employer.date}`;
// }
// for(let i = 0; i < employees.length; i++) {
//     const info = getInfoEmployer(employees [i] as TEmployer);
//     console.log(info)
// }
// const number = [1, 2, 4, 323, 213, 213, 21]
// // добавление элемента в конце массива т начало массива
// numbers.push(5)
// numbers.unshift(77777)
// // удаление элемента из конца массива и начала массива
// numbers.pop()
// numbers.shift()
// console.log(numbers)
// // попытка получения элемента из массива
// const element = numbers.find((item) => item == 21)
// console.log(element)
// // получение всех элементов, удовлетворяющих условию
// // const elements = numbers.filter((item) => item > 21)
// // console.log(elements)
// // // изменение каждого элемента массива
// // const elements1 = numbers.map((item) => item / 3)
// // console.log(elements1)
const employees = [
    { name: 'Adik', age: 19, salary: 200 },
    { name: 'John', age: 22, salary: 2000 },
    { name: 'Alice', age: 32, salary: 3000 },
    { name: 'Bob', age: 28, salary: 2500 },
];
const employeesWithBonus = employees.map(item => {
    if (item.age > 20) {
        return {
            ...item,
            salary: item.salary * 1.1
        };
    }
    return item;
});
console.log(employeesWithBonus);
const numbers = [1, 2, 4, 323, 213, 213, 21];
numbers.sort((a, b) => b - a);
console.log(numbers);
// переборка массива (рнельзя менять элементы, только обращаться к ним)
numbers.forEach((num) => {
    if (num > 100) {
        console.log(num);
    }
});
// reduce - свертка массива в одно значение
const sum = numbers.reduce((acc, num) => acc + num + 0);
console.log('Sum:', sum);
// проверка на наличие элемента в массиве (вернет false или true)
const num = numbers.includes(2);
// есть ли в массиве элемент с подходящим условием
const isNumMore300 = numbers.some((n) => n > 300);
// проверяет является ли каждый элемент массива подходящим по условию
const areAllNumMore0 = numbers.every((n) => n > 0);
//# sourceMappingURL=script.js.map