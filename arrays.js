// 1
const arr = [4, 5, 3, 5, 2, 4, 5, 3]
console.log((arr.reduce((a,b)=>a+b)/arr.length).toFixed(2));

// 2
console.log(arr.filter(grade =>grade > 3).map(grade=>`Оценка ${grade}`))

// 3
const fru = ["банан", "яблоко", "вишня", "абрикос", "груша"] 
console.log(fru.sort().join(", "))

// 4
const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
console.log(products.filter(p => p.price<10000).map(p=>p.name))
console.log(products.map(p=>p.name))
console.log(products.reduce((a,p)=> a+p.price,0))

// 5
const nums = [12, 45, 7, 33, 18]
console.log(nums.some(n=>n>40))
console.log(nums.every(n=>n>5))