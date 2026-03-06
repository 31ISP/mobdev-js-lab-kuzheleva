// 1 
const temperature = 36.6789
console.log(temperature.toFixed(1))  

// 2
const a = 17;
const b = 5;
console.log(Math.floor(a/b));
console.log(a%b);

// 3
const rand = Math.floor(Math.random()*10)+1;
console.log(rand);

// 4
 console.log(isNaN("100" / 5)); // f
 console.log(isNaN("сто" /5)); // t

 // 5 
 const num = [14, -3, 77, 0, -100, 42];
 console.log(Math.max(...num)); // 77
 console.log(Math.min(...num));  // -100