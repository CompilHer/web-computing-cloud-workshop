"use strict";

const employees = [
    { name: "Amit Kulkarni", age: 27, department: "Backend Engineering", salary: 72000 },
    { name: "Priya Deshmukh", age: 29, department: "Cloud Infrastructure", salary: 88000 },
    { name: "Rohan Joshi", age: 25, department: "Frontend Engineering", salary: 65000 }
];

let totalSalary = 0;
let highestPaid = employees[0];

console.log("=== Employee Directory ===");
for (let i = 0; i < employees.length; i++) {
    const emp = employees[i];
    console.log(`${i + 1}. ${emp.name} | Age: ${emp.age} | Dept: ${emp.department} | Salary: INR ${emp.salary}`);
    totalSalary += emp.salary;
    if (emp.salary > highestPaid.salary) {
        highestPaid = emp;
    }
}

console.log("\n=== Employee Names ===");
for (let i = 0; i < employees.length; i++) {
    console.log(`- ${employees[i].name}`);
}

console.log(`\nTotal Payroll : INR ${totalSalary}`);
console.log(`Highest Paid  : ${highestPaid.name} (${highestPaid.department} - INR ${highestPaid.salary})`);
