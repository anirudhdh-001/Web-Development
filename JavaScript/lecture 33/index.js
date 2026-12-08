// let product = {
//     name: "iphone",
//     price: 99999,
//     avgRating: 4.5,
//     totalReviews: 45,
//     discount: 10,
//     productName: "iphone 12",
//     printProductName: function () {
//         console.log(this.productName);
//     },
//     printDiscount() {
//         console.log(this.discount);
//     }
// }

// product.printProductName()
// product.printDiscount()
// console.log(product);
// console.log(product.name);
// console.log(product["discount"]);
// console.log(product["price"]);

// console.log(Object.keys(product));
// console.log(Object.values(product));
// console.log(Object.entries(product));

// product1 = [1, 2, 3, 4]

// for (value of product1) {
//     console.log(value);
// }

// product1.forEach(function (value, index) {
//     console.log(value, index);
// })

// for(value in product){
//     console.log(value); //in returns keys
// }



// destucturing

// product1 = [1, 2, 3, 4]
// const [a, b, c, d] = [1, 2, 3, 4]
// console.log(a);

// let product = {
//     name: "iphone",
//     price: 99999,
//     avgRating: 4.5,
//     totalReviews: 45,
//     discount: 10,
//     productName: "iphone 12",
//     printProductName: function () {
//         console.log(this.productName);
//     },
//     printDiscount() {
//         console.log(this.discount);
//     }
// }

// let { price, total, discount } = product
// console.log(price, total, discount);

// let product = {
//     name: "iphone",
//     price: 99999,
//     avgRating: 4.5,
//     totalReviews: 45,
//     discount: 10,
//     productName: "iphone 12",
//     printProductName: function () {
//         console.log(this.productName);
//     },
//     printDiscount() {
//         console.log(this.discount);
//     }
// }


// for ([key, value] of Object.entries(product)) {
//     console.log(key, value);
// }


// spred

// let a = [1, 2]
// let b = [3, 4]

// let c = [...a, ...b]
// console.log(...c);


// rest

const [a, b, ...hello] = [1, 2, 3, 4]
console.log(hello);