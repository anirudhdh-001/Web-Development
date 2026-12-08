let mark = 99;

if (mark > 100) {
    console.log("invalid score");
} else if (mark < 0) {
    console.log("invalid score");
} else if (mark  >= 90 && mark <= 100) {
    console.log("Grade A+");
} else if (mark  >= 80 && mark <= 89) {
    console.log("Grade A");
} else if (mark >= 70 && mark <= 79) {
    console.log("Grade B");
} else if (mark >= 60 && mark <= 69) {
    console.log("Grade C");
} else if (mark >= 50 && mark <= 59) {
    console.log("Grade D");
} else if (mark >= 35 && mark <= 49) {
    console.log("Grade E");
} else {
    console.log("Fail");
}

let marks = 99;
let grade;

switch (true) {
    case (marks > 100):
        grade = "invalid score";
        break;
    case (marks < 0):
        grade = "invalid score";
        break;
    case (marks >= 90 && marks <= 100):
        grade = "A+";
        break;
    case (marks >= 80 && marks <= 89):
        grade = "A";
        break;
    case (marks >= 70 && marks <= 79):
        grade = "B";
        break;
    case (marks >= 60 && marks <= 69):
        grade = "C";
        break;
    case (marks >= 50 && marks <= 59):
        grade = "D";
        break;
    case (marks >= 35 && marks <= 49):
        grade = "E";
        break;
    default:
        grade = "Fail";
}

console.log(grade);