// function convertIntoPositiveNumber (num) {
//     return num * -1 ;
// }

// let positiveNum = convertIntoPositiveNumber(-10)

// console.log(positiveNum);

// let positiveNum2 = Math.abs(-10);
// console.log(positiveNum2);

// let min = 1;
// let max = 6;

// let result = Math.floor(Math.random() * (max - min +1)) + min;
// console.log(result);

// let num1 = "45";
// let num2 = "75";
// console.log(parseInt(num1) + parseInt(num2));

// let num = 423.55555161;
// console.log(num.toFixed(2));

// let str = "Hello Dosto"; //paragraph serching
// console.log(str.includes("ello") && str.includes("."));

// let fileName = "Image.jpg";
// console.log(fileName.endsWith(".png") || fileName.endsWith(".jpg"));

// let greet = "hello dosto , hello fhdjkh";
// console.log(greet.replace("hello" , "hi"));
// console.log(greet.replaceAll("hello" , "hi"));


// Date

// console.log(Date.now());
// let date = new Date();
// console.log(date.getDay());
// console.log(date.getMonth());
// console.log(date.getFullYear());
// console.log(date.toLocaleDateString());
// console.log(date.toLocaleTimeString());
// console.log(date.toDateString());



// Array

// let products = ["Tshirt" , "Lower" , "Cap" ,"Shoes"]

// console.log(products[1] , products[2]);
// console.log(products[products.length-1]);
// console.log(products.at(-1));

// let products = ["Tshirt" , "Lower" , "Cap" ,"Shoes"]

// for (i = 0; i < products.length; i++) {
//     // console.log(i);
//     console.log(products[i]);
// }

// let products = [["Tshirt", 500], ["Lower", 100], ["Cap", 50], ["Shoes", 1500]]
// // console.log(products[0][1]);
// for (i = 0; i < products.length; i++) {
//     // console.log(products[i][0]);
//     console.log(products[i][0], products[i][1]);
// }

// let products = ["Tshirt" , "Lower" , "Cap" ,"Shoes"]

// products.push("Shirt"); //add 

// products.pop(); //remmove
// products.pop();

// products.unshift("abcd") //start main add

// products.shift() //start main delete
// console.log(products);

let min = 1;
let max = 6;

let randomNumber = Math.floor(Math.random() * (max - min + 1) + min)
console.log(randomNumber);