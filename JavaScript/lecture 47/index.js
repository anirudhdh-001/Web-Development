// async function fun1() {
//     // console.log("Hi");
//     return 11
// }

// function fun2() {
//     // console.log("Hello");
//     return Promise.resolve(10)
// }

// console.log(fun1());
// console.log(fun2());


// console.log("a");

// async function fun3() {
//     console.log("b");
// }

// console.log("c");

// fun3()

// async function fun4() {
//     // fun3().then(data => {
//     //     console.log(data);
//     // })

//     let data = await fun3()
//     console.log(data);
// }

// fun4()

// async function fun3() {
//     return "hello"
// }

// function fun4() {
//     return Promise.resolve("hii")
// }

// async function fun5() {
//     console.log("1");
//     let data = await fun3()
//     console.log("2");
//     let data2 = await fun4()
//     console.log("3");
//     console.log(data, data2);
// }

// console.log("abc");

// fun5()
// console.log("99"); 

// function searchPizza() {
//     return new Promise(function (resolve, reject) {
//         console.log("Pizza searching...");
//         setTimeout(function fun1() {
//             console.log("Here is the Pizza's Menu.");
//             let price = 500;
//             resolve(price)
//         }, 2000)
//     })

// }

// function addToCart(price) {
//     return new Promise(function (resolve, reject) {
//         console.log("Pizza adding to cart...");
//         setTimeout(function fun2() {
//             console.log("Pizza Added to cart");
//             resolve(price)
//         }, 3000)
//     })
// }

// function paymet(price) {
//     return new Promise(function (resolve, reject) {
//         console.log(`Payment Initiated , Amount : ${price}`);
//         setTimeout(function fun3() {

//             let isPaymentSuccessful = true

//             if (isPaymentSuccessful) {
//                 console.log(`Payment Completed, Amount : ${price}`);
//                 resolve()
//             } else {
//                 reject("Bhaiya payment failed")
//             }
//         }, 5000)
//     })
// }

// async function orderFood() {
//     try {
//         let price = await searchPizza();
//         await addToCart();
//         await paymet(price);
//         console.log("Bas aa hi gaya pizza");
//     } catch (error) {
//         console.log(error);
//     }
// }

// orderFood();

function fun1() {
    return Promise.resolve("fun1")
}

function fun2() {
    return Promise.resolve("fun2")
}

function fun3() {
    return Promise.resolve("fun3")
}

let result = Promise.all([fun1(), fun2(), fun3()])

console.log(result);