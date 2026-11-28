//חלק א

//א1
function square(n){
    return n*n;
}
console.log(square(5));

// א2
function greet(name,greeting="שלום"){
return `${greeting} ${name}`;
};
console.log(greet("שרה","ערב טוב"));

// א3
const calculate=(a, b, operation)=>{
 return operation(a, b);
};
let result1 = calculate(6, 3, (x, y) => x + y);
let result2 = calculate(6, 3, (x, y) => x - y);
let result3 = calculate(6, 3, (x, y) => x * y);
console.log(result1, result2, result3);
