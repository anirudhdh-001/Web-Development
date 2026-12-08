let user1 = {
    name: "Raina",
    age: 23,
    // printName() {
    //     console.log(`Hi I am ${this.name}`);
    // }
}

let user2 = {
    name: "N",
    age: 23,
}

// user1.printName()
// user1.printName.call(user2)

function printName(country, state) {
    console.log(`Hi I am ${this.name} from ${country} ${state}`);
}

// printName.call(user1, "India")
// printName.call(user2, "Australia")

// printName.apply(user1, ["India","gj"])
// printName.apply(user2, ["Australia","mm"])

const newFun = printName.bind(user1, "India", "gj")
console.log(newFun);
newFun()