const sentence = "  javascript — это просто!  "
const trimcast = sentence.trim()
const whoutj = trimcast.slice(1,-1)
console.log('1)', trimcast.slice(0,1).toUpperCase()+whoutj)

const first = 'Иван'
const second = 'Иванов'
const group = 'ИСР-21'
const mark = '4.75'
console.log('2)', `Студент ${second} ${first}, группа ${group}, средний балл: ${mark}`)

const date = "2025-03-15"
const dateArray = date.split('-')
const newDate = dateArray.reverse()
console.log('3)', newDate.join('.'))

const nodejs = "Node.js разработчик"
console.log('4)', nodejs.startsWith("Node"), nodejs.endsWith("разработчик"));

const num = "42"
console.log('5)', num.padStart(8, "0"));
