// console.log("task 1");

// setTimeout(() => {
//     console.log("task 2");
// }, 4000)

// setTimeout(() => {
//     console.log("task 5");
// }, 1000)

// setTimeout(() => {
//     console.log("task 4");
// }, 2000)

// console.log("task 3");

count = 1;

let id = setInterval(function () {
    count++
    if (count > 5) {
        clearInterval(id)
    }

    console.log("Hii");

}, 1000)

// const body = document.querySelector("body");

// let colorStr = "0123456789abcdef";

// setInterval(() => {
//     let color = "";
//     for (i = 0; i < 6; i++) {
//         let changeColor = Math.floor(Math.random() * colorStr.length)
//         color = color + colorStr[changeColor];
//     }
//     body.style.backgroundColor = `#${color}`
// }, 1000) 