const marks = [4, 5, 3, 5, 2, 4, 5, 3]
const lenMarks = marks.length
const allMarks = marks.reduce((acc, n) => acc + n, 0)
const newMarks = allMarks/lenMarks
console.log('1)', newMarks.toFixed(2));

const goodMark = marks.filter(n => n > 3)
const markMap = goodMark.map(n => "Оценка: "+n)
console.log(markMap);
