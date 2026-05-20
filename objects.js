const book = {
    title: '«Мастер и Маргарита»',
    author: 'Булгаков М.А.',
    year: 1967,
    pages: 480,
    available: true,
    info() {
        return `${this.title}, ${this.author}, ${this.year} г., ${this.pages} стр.`
    }
}
console.log('1)', book.info());

const { title, author } = book
const { rating = 0 } = book
console.log('2)', title, author, rating);

const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]
const passStud = students.filter(n => n.passed == true)
const mapStud = passStud.map(n => n.name)
console.log('3)');
console.log('   a)', mapStud);

console.log('   b)', students.find(n => n.grade > 4.5));


const lenStud = students.length
const allMarks = students.reduce((acc, n) => acc + n.grade, 0)
const newMarks = allMarks/lenStud
console.log('   c)', newMarks.toFixed(1));

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
function mergeUsers(user1, user2) { return {...user1, ...user2}}
console.log('4)', mergeUsers(u1, u2));

function countByField(arr, field) {
return arr.reduce((acc, i) => {
    const k = i[field]
    acc[k] = (acc[k] || 0) + 1
    return acc
  }, {})
}

console.log("5)", countByField(students, "passed"))
