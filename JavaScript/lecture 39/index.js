// let h1 = document.getElementById("h1")
// let h1 = document.querySelectorAll("h1")
// let h1 = document.querySelector("h1")
// let h1 = document.querySelector(".h1")
// let h1 = document.querySelector("#h1")

// console.log(h1);

// let p = document.querySelector("#desk");
// p.textContent = "Hello baccho"
// p.innerHTML = "<b>Hello</b>" // very very risky
// p.innerText

// p.setAttribute("style", "background-color:red ; font-size: 100px")
// console.log(p);

// let btn = document.querySelector("#btn");
// btn.setAttribute("disabled", "true")
// btn.textContent = "Remove"

// let res = btn.getAttribute("style")
// console.log(res);

// p.removeAttribute("style")

// p.classList.add("random")
// p.classList.remove("random")

// p.classList.toggle()
//  p.classList.contains("random")//gives true or false


// p.style.backgroundColor ="blue"//camel case

// p.dataset.helloDostoHii = "Hii"





// let div = document.createElement("div")
// let div2 = document.createElement("div")
// div.textContent = "Hello"
// div2.textContent = "Hi"

// let body = document.querySelector("body")
// // body.appendChild(div)
// // body.append(div, div2) // insert last in body
// body.prepend(div, div2) // insert start in body

// console.log(div);


let products = [
    {
        name: "iphone 17",
        price: 199999
    },
    {
        name: "Nokia 3310",
        price: 2000
    },
    {
        name: "LAVA",
        price: 10000
    },
    {
        name: "Samsung",
        price: 39999
    },
    {
        name: "Realme",
        price: 22000
    }
]

let productList = document.querySelector("#product-list")

products.forEach((product) => {
    const card = document.createElement("p")
    card.textContent = `${product.name} - ${product.price}`
    productList.append(card)
})