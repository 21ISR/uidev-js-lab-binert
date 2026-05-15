const marks = [4, 5, 3, 5, 2, 4, 5, 3]
const lenMarks = marks.length
const allMarks = marks.reduce((acc, n) => acc + n, 0)
const newMarks = allMarks/lenMarks
console.log('1)', newMarks.toFixed(2));

const goodMark = marks.filter(n => n > 3)
const markMap = goodMark.map(n => "Оценка: "+n)
console.log('2)', markMap.join(', '));

const fruts = ["банан", "яблоко", "вишня", "абрикос", "груша"]
const sortFruts = fruts.sort()
console.log('3)', sortFruts.join(", "));

console.log('4)');

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const prodSort = products.filter(n => n.price >= 10000)
console.log('   a)', prodSort);

const names = products.map(n => n.name)
console.log('   b)', names.join(', '));

const pricesAll = products.reduce((acc, n) => acc + n.price, 0)
console.log('   c)', pricesAll);

const nums = [12, 45, 7, 33, 18]
console.log('5)', nums.some(n => n > 40), nums.every(n => n > 5));
