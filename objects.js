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
