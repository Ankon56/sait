let money = +prompt("Ваш бюджет на месяц?", "");
let time = +prompt("Введите дату в формате YYYY-MM-DD", "");


let appData = {
    budget : money,
    timeData : time,
    expenses : {},
    optionalExpenses : {},
    income : [],
    savings : false
}

let i = 0;
    
while (i < 2) {
     let a = prompt("Введите обязательную статью расходов в этом месяце", "");
     let b = prompt("Во сколько обойдется?", "");
    i++;

    if (typeof(a) === 'string' && a != null && b != null && a != "" && b != "" && 
        a.length < 50) {
        appData.expenses[a] = b;
    } else {
        i = i - 1;
    }
}

alert("Бюджет на 1 день составляет " + Math.round(appData.budget / 30));

console.log(appData.expenses);
console.log(appData.budget);
console.log(appData.timeData);

