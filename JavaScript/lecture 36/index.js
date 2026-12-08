var a = 5;
let b = 10;
console.log(a + b);


function outter() {
    let num1 = 10;
    let num2 = 20;
    var a = "Hi";

    function inner() {
        let num1 = 50;
        let num2 = 60;
        return num1 + num2;
    }

    const result = inner() + num1 + num2;

    return result
}

const result = outter();
console.log(result);
