let message = "Выбери профессию : \n1 - ERP-программист; 2 - Верстальщик; 3 - HR; 4 - Тимлид; 5 - TESTER; 6 - Выйти";
let IsRepeat = true;
while (IsRepeat) {
    let ProfessionNum = prompt(message);
    if (Number(ProfessionNum) == 5) {
        alert('Software Tester, Software Testing Engineer проверяет работоспособность программного обеспечения, оценивает его с точки зрения экспертов и обычных пользователей, главная цель работы тестировщика ПО – выявить и устранить ошибки в софте.');
    } 
    else if (Number(ProfessionNum) == 4) {
        alert('Тимлид (Team leader) Тимлид руководит командой разработчиков.');
    }
    else if (Number(ProfessionNum) == 3) {
        alert('Нанимают людей на выбранную профессию, учитывая их навыки.');
    }
    else if (Number(ProfessionNum) == 2) {
        alert('Функциональные обязанности HTML-верстальщика – это перевод нарисованной дизайнером картинки на язык, понятный любому браузеру, то есть преобразование макета в живой сайт, который видят пользователи');
    }
    else if (Number(ProfessionNum) == 1) {
        alert('ERP-программист (programmer Enterprise Resource Planning (ERP)) разрабатывает и обслуживает системы автоматизации учета, управления и планирования на предприятии (ERP-системы).');
    }
    else if (Number(ProfessionNum) == 6) {
        IsRepeat = false;
    }
    else {
        alert('Неизвестный запрос')
    }
}

let PopularPeople = ["Билл Гейтс", "Марк Цукерберг", "Гвидо Ван Россум", "Ларри Пейдж", "Сергей Брин", "Кен Томпсон"];
PopularPeople.forEach(Element => console.log(Element));

let IT_Lang = prompt('Введите изучаемый язык (приоритетный): 1 - Python | 2 - JS | 3 - C# | 4 - Java | 5 - C++ | 6 - SQL | 7 - Прочие');
IT_Lang = Number(IT_Lang);
console.log(IT_Lang);
switch (IT_Lang) {
    case 1:
        alert('Python is a high-level, general-purpose programming language. It supports multiple programming paradigms, including structured (particularly procedural), object-oriented and functional programming.');
    case 2:
        alert('JavaScript is a programming language and core technology of the Web, alongside HTML and CSS. It was created by Brendan Eich in 1995.');
    case 3:
        alert('C# is a general-purpose high-level programming language supporting multiple paradigms.');
    case 4:
        alert('Java is a high-level, general-purpose, memory-safe, object-oriented programming language. Java gained popularity shortly after its release');
    case 5:
        alert('C++. First released in 1985 as an extension of the C programming language, adding object-oriented (OOP) features, it has since expanded significantly over time adding more OOP and other features.');
    case 6:
        alert("SQL (Structured Query Language) is a structured query language for working with relational databases (DB)");
    case 7:
        alert("Прочие языки");
    default:
        alert("Увы, информации об этих языках у нас нет.");
    }



let Dictionary = {
    Server: "Computer",
    Browser: "Programm",
    Bit: "Measurment",
    Python: "language",
    hard_disk: "data",
    firewall: "Defence",
    Algorithm: "Instruction",
    Data_base: "Storage",
    Memory: "OZY",
    Code: "Commands",
}

let NewDict = Object.create(Dictionary);
NewDict.Megabite = "Measurment";
NewDict.Developer = "Programmer";
NewDict.Script = "Commands";

for (let key in NewDict) {
    console.log(key + " = " + NewDict[key]);
}