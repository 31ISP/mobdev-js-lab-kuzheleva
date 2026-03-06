// 1
const sentence = "  javascript — это просто!  ".trim()
console.log(sentence[0].toUpperCase() + sentence.slice(1));

// 2 
const name = "Иванов Иван"
const group = "ИСР-21"
const bal = 4.75
console.log("№2", `Студент: ${name}, группa: ${group}, средний балл: ${bal}`) 

// 3 
const date ="2025-03-15";
const pat = date.split("-")
const fdata = (`${pat[2]}.${pat[1]}.${pat[0]}`)
console.log(fdata);

// 4
const text = "Node.js разработчик";
console.log(text.startsWith("Node"));
console.log(text.endsWith("разработчик"));

// 5 
console.log("42".padStart(8, "0"))