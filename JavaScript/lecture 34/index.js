// let student = {
//     name: "Nirmal",
//     rollNo: 18,
//     subject: ["math", "science", "english"],
// }

// // let { subject, name, rollNo } = student
// // console.log(subject);

// let { subject: vinay, score = 100, ...variable } = student
// console.log(score)


// let obj1 = {
//     name: "Ajay",
//     phone: 123654789,
// }

// let obj2 = {
//     add: "Akash",
//     mobile: 1236544545,
// }

// let obj3 = { ...obj1 , ...obj2 }

// console.log(obj3);


// const arr=[1,2,3,4]
// arr[1]="updated"
// console.log(arr);

// const obj ={
//     name:"vishal",
//     rollNo : 12,
//     address:null,
// }

// obj["name"]="vaishakh"
// delete obj.rollNo
// console.log(obj);
// console.log(obj.address?.street); //use ? optional chain gives undefined


// let arr1 = [1,2,3,4,5,6]
// // arr1.splice(1,3) //delete
// // arr1.splice(3,0,2) //["xyz"] for add take zero
// arr1.splice(3,2,["replace"]) //for repplace take step like 123
// console.log(arr1);

// let arr1 = [1, 2, 3, 4, 5, 6]
// // let trimArr = arr1.slice(2, 4)

// // console.log(trimArr);

// // console.log(arr1.indexOf(2));

// let result = arr1.find((value) => {
//     return value === 2;
// })
// console.log(result);

// let arr3 = [1, 2, 3, 4, 5, [6, 7, 8, [9, 10, 11]]]

// console.log(arr3.flat(Infinity));



// let originalPrices = [100, 200, 300]

// let discountedPrice = []

// for (value of originalPrices) {
//     discountedPrice.push(value * 0.9)
// }

// console.log(originalPrices);
// console.log(discountedPrice);

// let discountedPrice2 = originalPrices.map((value) => value * 0.9)

// console.log(discountedPrice2);

// let students = [
//     {
//         name: "rohan",
//         marks: 50,
//     },
//     {
//         name: "sohan",
//         marks: 40,
//     },
//     {
//         name: "rohan",
//         marks: 30,
//     },
//     {
//         name: "mohan",
//         marks: 10,
//     },
// ]

// const studentesName = students.map((students) => students.name)
// const studentesMarks = students.map((students) => students.marks)
// console.log(studentesName, studentesMarks);

// let boostMarks = students.map((students) => ({ ...students, marks: students.marks + 10 }))
// console.log(boostMarks);


// // let failedStudents = []

// // students.forEach((students) => {
// //     if (students.marks < 14){
// //         failedStudents.push(students)
// //     }
// // })

// const failedStudents = students.filter((students) => students.marks < 14)

// console.log(failedStudents);



// let marks = [10, 20, 30, 40, 50, 60]
// // let totalMarks = 0
// // marks.forEach((marks) => totalMarks = totalMarks + marks)
// const totalMarks = marks.reduce((totalMarks, marks) => totalMarks + marks, 0)
// console.log(totalMarks);


// const attandance = ["p", "a", "p", "a"]
// const obj = attandance.reduce((acc, value) => {
//     acc[value] = (acc[value] || 0) + 1;
//     return acc
// }, {})
// console.log(obj);

