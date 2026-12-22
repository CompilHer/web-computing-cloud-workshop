"use strict";

const student = {
    name: "Aniket Aragkar",
    age: 20,
    city: "Navi Mumbai",
    course: "B.E. Information Technology",
    marks: 86
};

console.log("Name  :", student.name);
console.log("Age   :", student.age);
console.log("City  :", student.city);
console.log("Course:", student.course);
console.log("Marks :", student.marks);

student.marks = 92;
student.email = "aniket.aragkar@example.com";

console.log("\nUpdated Student Object:", student);
