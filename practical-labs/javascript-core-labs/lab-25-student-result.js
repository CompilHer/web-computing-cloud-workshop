"use strict";

const studentName = "Aniket Aragkar";
const subject1 = 84;
const subject2 = 78;
const subject3 = 91;

const totalMarks = subject1 + subject2 + subject3;
const averageMarks = totalMarks / 3;
const result = averageMarks >= 40 ? "Pass" : "Fail";

console.log(`Student Name : ${studentName}`);
console.log(`Total Marks  : ${totalMarks} / 300`);
console.log(`Average      : ${averageMarks.toFixed(2)}`);
console.log(`Result       : ${result}`);
