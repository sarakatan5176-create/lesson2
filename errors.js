// חלק ג - מצאי את השגיאות
function add(a, b) {
 return a + b;//חסר RETURN
}
console.log("סכום:", add(2, 3));

function greeting(name) {
  return "שלום " + name;//חסר E וזה אמור להיות אותו דבר כמו בתוך הסוגריים
}
console.log(greeting("דנה"));

const player = { name: "דנה", points: 10 };
function addPoints(p, amount) {
  p.points = p.points + amount;
}
addPoints(player,5);//היה חסר ערך לנקודות
console.log(player.points);

const double = x => x * 2;
console.log(double(4));//כי חסר את המספר (X) שבו נכפיל ב2

const quantity = 3;//היה מרכאות שהופכות אותו למחרוזת ולא למספר
console.log(quantity + 10);