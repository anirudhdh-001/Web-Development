// let btn = document.querySelector("#gift-revel");
// let h1 = document.querySelector("#gift")

// function giftRevel(event) {
//     console.log(event);
//     console.log(event.type);
//     console.log(event.target);
//     console.log(event.currentTarget);
//     h1.classList.remove("hidden")
//     h1.classList.add("visible")
// }

// function fun1() {
//     console.log(e);
// }
// btn.addEventListener('click', fun1)

// // btn.addEventListener('click', () => {
// //     console.log("hello hello chekak");
// // })

// btn.removeEventListener('click', fun1, { once: true })

// let outter = document.querySelector("#outter");
// let inner = document.querySelector("#inner");
// let btn2 = document.querySelector("#btn2");

// outter.addEventListener('click', (e) => {
//     e.stopPropagation()
//     console.log("outter");
// })

// inner.addEventListener('click', (e) => {
//     e.stopPropagation()
//     console.log("inner");
// })

// btn2.addEventListener('click', (e) => {
//     e.stopPropagation()
//     console.log("btn2");
// })

let products = [
    {
        id: "1",
        name: "Iphone 20",
        price: 12342,
        imgUrl: "https://m.media-amazon.com/images/I/61knPJtYRpL._SX679_.jpg"
    },
    {
        id: "2",
        name: "Samsung 15",
        price: 62324,
        imgUrl: "https://m.media-amazon.com/images/I/61knPJtYRpL._SX679_.jpg"
    },
    {
        id: "3",
        name: "MI 23",
        price: 35354,
        imgUrl: "https://m.media-amazon.com/images/I/61knPJtYRpL._SX679_.jpg"
    },
    {
        id: "4",
        name: "Poco 10",
        price: 43534,
        imgUrl: "https://m.media-amazon.com/images/I/41D9TUZxXwL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
        id: "5",
        name: "Lava 12",
        price: 53422,
        imgUrl: "https://m.media-amazon.com/images/I/61knPJtYRpL._SX679_.jpg"
    },
]


let productList = document.querySelector("#product-list")

products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("singleProduct");

    card.dataset.productId = product.id;
    const dltBtn = document.createElement("button");
    dltBtn.textContent = "Remove product"

    card.innerHTML = `<div>
       <img src=${product.imgUrl} alt="">
    </div>
    <div class="productDetail">
        <p>${product.name}</p>
        <p>${product.price}</p>
    </div> `

    card.append(dltBtn)

    productList.append(card)

    dltBtn.addEventListener('click', (e) => {
        card.remove();
    })
})


// dltBtn.addEventListener("click", function () {
//     card.remove(); // removes the whole card
// });