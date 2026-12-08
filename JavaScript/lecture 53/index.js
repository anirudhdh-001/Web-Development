let user = {
    Name: "abc",
    age: 12
}

// console.log(user);

Array.prototype.printItems = function () {
    for (let i = 0; i < this.length; i++) {
        console.log(this[i]);
    }
}

let arr = [1, 2, 3,]

// console.log(arr.__proto__.__proto__ === user.__proto__);
// console.log(arr.__proto__);



let colors = ["red", "blue", "black"]
arr.printItems()
colors.printItems()
console.log(arr.printItems() === colors.printItems());