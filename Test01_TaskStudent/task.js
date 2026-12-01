function calculate() {

    let year = Number(document.getElementById("year").value);

    // Проверяем, является ли год високосным
    let leapYear;

    if (year % 400 === 0) {
        leapYear = true;
    } else if (year % 100 === 0) {
        leapYear = false;
    } else if (year % 4 === 0) {
        leapYear = true;
    } else {
        leapYear = false;
    }

    // Определяем век
    let century = Math.ceil(year / 100);

    // Выводим результат
    if (leapYear) {
        document.getElementById("result").innerHTML =
            "Год " + year + " является високосным.<br>" +
            "Он относится к " + century + " веку.";
    } else {
        document.getElementById("result").innerHTML =
            "Год " + year + " не является високосным.<br>" +
            "Он относится к " + century + " веку.";
    }
}