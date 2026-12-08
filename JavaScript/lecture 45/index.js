// function fun1(callback) {
//     console.log("Hi");
//     callback();
// }

// function cb() {
//     console.log("This is a call back function");
// }

// fun1(cb)

// let arr = ["a", "b", "c","d"]

// arr.forEach()
// arr.map()


function searchPizza(cb1) {
    console.log("pizza searching...");
    setTimeout(function () {
        console.log("Here is the Pizza's menu");
        let price = 500;
        cb1(price);
    }, 2000)
}

function addToCart(cb2) {
    console.log("pizza adding to cart");
    setTimeout(function () {
        console.log("Pizza added to cart");
        cb2();
    }, 3000);
}

function payment(price, cb3) {
    console.log(`payment Initiated , Amount : ${price}`);
    setTimeout(function () {
        console.log(`Payment Completed, Amount : ${price}`);
        cb3();
    }, 5000);
}
searchPizza(function (price) {
    addToCart(function () {
        payment(price, function () {
            console.log("Bas pizza aa hi gaya");
        })
    })
})