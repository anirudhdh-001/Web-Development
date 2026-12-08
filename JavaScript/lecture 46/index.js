// const p = new Promise(function (resolve, reject) {
//     // resolve("Hi")
//     reject("server down")
// })

// p.then(function onFulfilled(val) {
//     console.log(val);
// }, function onRejected(val) {
//     console.log(val);
// })

// const res = p.then(function (val) {
//     console.log(val);
// })
//     .then(() => { })
//     .then()
//     .then()
//     .catch(function (val) {
//         console.log(val);
//     }).finally(function(){
//         console.log("Hamesha chalega");
//     })


// console.log("a");

// const p2 = new Promise(function (resolve, reject) {
//     console.log("b");
// })

// console.log("c");


function searchPizza() {
    return new Promise(function (resolve, reject) {
        console.log("Pizza searching...");
        setTimeout(function fun1() {
            console.log("Here is the Pizza's Menu.");
            let price = 500;
            resolve(price)
        }, 2000)
    })

}

function addToCart(price) {
    return new Promise(function (resolve, reject) {
        console.log("Pizza adding to cart...");
        setTimeout(function fun2() {
            console.log("Pizza Added to cart");
            resolve(price)
        }, 3000)
    })
}

function paymet(price) {
    return new Promise(function (resolve, reject) {
        console.log(`Payment Initiated , Amount : ${price}`);
        setTimeout(function fun3() {

            let isPaymentSuccessful = false

            if (isPaymentSuccessful) {
                console.log(`Payment Completed, Amount : ${price}`);
                resolve()
            } else {
                reject("Bhaiya payment failed")
            }
        }, 5000)
    })
}

let res = searchPizza()
let price = 0
res.then(function (price) {
    return addToCart(price)
}).then(function (price) {
    return paymet(price)
}).then(function () {
    console.log("Bss Aa hee gaya Pizza");
}).catch(function (err) {
    console.log(err);
})